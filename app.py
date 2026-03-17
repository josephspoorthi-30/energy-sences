from flask import Flask, render_template, request, redirect, url_for, flash, jsonify
import os
from flask_login import LoginManager, login_user, login_required, logout_user, current_user
from werkzeug.security import generate_password_hash, check_password_hash
from flask_cors import CORS
from models import db, User, Appliance

app = Flask(__name__)
# Enable CORS for all routes - adjust origins in production if needed
CORS(app, supports_credentials=True)

app.config['SECRET_KEY'] = 'super-secret-energy-key-2026'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///energy.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# Session settings for cross-domain cookies
app.config['SESSION_COOKIE_SAMESITE'] = 'None'
app.config['SESSION_COOKIE_SECURE'] = True  # Must be True for SameSite=None

db.init_app(app)
with app.app_context():
    db.create_all()

login_manager = LoginManager()
login_manager.login_view = 'login'
login_manager.init_app(app)

@app.route('/health')
def health():
    return jsonify({'status': 'healthy', 'message': 'Energy Sences API is running'})

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# --- Pages Routes ---
@app.route('/')
def home():
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
    return redirect(url_for('login'))

@app.route('/login', methods=['GET', 'POST'])
def login():
    if current_user.is_authenticated:
        return redirect(url_for('dashboard'))
        
    if request.method == 'POST':
        # API behavior for login if JSON requested
        if request.is_json:
            data = request.get_json()
            email = data.get('email')
            password = data.get('password')
            
            user = User.query.filter_by(email=email).first()
            if user and check_password_hash(user.password_hash, password):
                login_user(user, remember=data.get('remember', False))
                return jsonify({'success': True, 'redirect': url_for('dashboard')})
            return jsonify({'success': False, 'message': 'Invalid email or password'}), 401
    
    return render_template('index.html')

@app.route('/signup', methods=['POST'])
def signup():
    if request.is_json:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        
        if User.query.filter_by(email=email).first():
            return jsonify({'success': False, 'message': 'Email already exists'}), 400
            
        new_user = User(
            email=email,
            password_hash=generate_password_hash(password, method='pbkdf2:sha256')
        )
        db.session.add(new_user)
        db.session.commit()
        
        login_user(new_user)
        return jsonify({'success': True, 'redirect': url_for('dashboard')})
        
    return jsonify({'success': False, 'message': 'Invalid request format'}), 400

@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('login'))

@app.route('/dashboard')
@login_required
def dashboard():
    return render_template('dashboard.html')

@app.route('/appliances')
@login_required
def appliances():
    return render_template('appliances.html')

@app.route('/analytics')
@login_required
def analytics():
    return render_template('analytics.html')

@app.route('/prediction')
@login_required
def prediction():
    return render_template('prediction.html')

@app.route('/optimization')
@login_required
def optimization():
    return render_template('optimization.html')

@app.route('/carbon')
@login_required
def carbon():
    return render_template('carbon.html')

@app.route('/profile')
@login_required
def profile():
    return render_template('profile.html')

# --- Profile API ---
@app.route('/api/profile', methods=['GET'])
@login_required
def get_profile():
    u = current_user
    appliance_count = Appliance.query.filter_by(user_id=u.id).count()
    return jsonify({
        'email': u.email,
        'full_name': u.full_name or '',
        'phone': u.phone or '',
        'location': u.location or '',
        'bio': u.bio or '',
        'avatar_color': u.avatar_color or '#2C7BE5',
        'appliance_count': appliance_count,
        'member_since': f'User #{u.id}'
    })

@app.route('/api/profile', methods=['POST'])
@login_required
def update_profile():
    data = request.get_json()
    u = current_user
    u.full_name = data.get('full_name', u.full_name or '')
    u.phone = data.get('phone', u.phone or '')
    u.location = data.get('location', u.location or '')
    u.bio = data.get('bio', u.bio or '')
    u.avatar_color = data.get('avatar_color', u.avatar_color or '#2C7BE5')
    db.session.commit()
    return jsonify({'success': True})

@app.route('/api/profile/password', methods=['POST'])
@login_required
def change_password():
    data = request.get_json()
    if not check_password_hash(current_user.password_hash, data.get('current_password', '')):
        return jsonify({'success': False, 'message': 'Current password is incorrect'}), 400
    if len(data.get('new_password', '')) < 6:
        return jsonify({'success': False, 'message': 'Password must be at least 6 characters'}), 400
    current_user.password_hash = generate_password_hash(data['new_password'], method='pbkdf2:sha256')
    db.session.commit()
    return jsonify({'success': True})


# --- API Endpoint routes for Appliances ---
@app.route('/api/appliances', methods=['GET'])
@login_required
def get_appliances():
    user_appliances = Appliance.query.filter_by(user_id=current_user.id).all()
    results = []
    for a in user_appliances:
        results.append({
            'id': a.id,
            'name': a.name,
            'category': a.category,
            'power_watts': a.power_watts,
            'daily_usage_hours': a.daily_usage_hours,
            'efficiency_rating': a.efficiency_rating
        })
    return jsonify(results)

@app.route('/api/appliances', methods=['POST'])
@login_required
def add_appliance():
    data = request.get_json()
    new_appliance = Appliance(
        name=data.get('name'),
        category=data.get('category', 'General'),
        power_watts=float(data.get('power_watts', 0)),
        daily_usage_hours=float(data.get('daily_usage_hours', 0)),
        efficiency_rating=data.get('efficiency_rating', 'Moderate'),
        user_id=current_user.id
    )
    db.session.add(new_appliance)
    db.session.commit()
    return jsonify({'success': True, 'id': new_appliance.id, 'dailyEnergyKwh': (new_appliance.power_watts * new_appliance.daily_usage_hours) / 1000}), 201

@app.route('/api/appliances/<int:id>', methods=['DELETE'])
@login_required
def delete_appliance(id):
    appliance = db.session.get(Appliance, id)
    if appliance is None:
        return jsonify({'success': False, 'message': 'Not found'}), 404
    if appliance.user_id != current_user.id:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 403
    db.session.delete(appliance)
    db.session.commit()
    return jsonify({'success': True})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=False)
