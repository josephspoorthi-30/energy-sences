from flask_sqlalchemy import SQLAlchemy
from flask_login import UserMixin

db = SQLAlchemy()

class User(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    # Profile fields
    full_name = db.Column(db.String(100), default='')
    phone = db.Column(db.String(30), default='')
    location = db.Column(db.String(100), default='')
    bio = db.Column(db.String(300), default='')
    avatar_color = db.Column(db.String(7), default='#2C7BE5')
    appliances = db.relationship('Appliance', backref='owner', lazy=True)

class Appliance(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    category = db.Column(db.String(50))
    power_watts = db.Column(db.Float, nullable=False)
    daily_usage_hours = db.Column(db.Float, nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    efficiency_rating = db.Column(db.String(20))
