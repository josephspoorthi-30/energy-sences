from app import app
from models import db, User
from werkzeug.security import generate_password_hash

with app.app_context():
    email = 'test@example.com'
    user = User.query.filter_by(email=email).first()
    if not user:
        user = User(
            email=email,
            password_hash=generate_password_hash('password123', method='pbkdf2:sha256'),
            full_name='Test User'
        )
        db.session.add(user)
        db.session.commit()
        print(f"User {email} created successfully.")
    else:
        user.password_hash = generate_password_hash('password123', method='pbkdf2:sha256')
        db.session.commit()
        print(f"User {email} already exists. Password updated.")
