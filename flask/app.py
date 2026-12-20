from flask import Flask, render_template, redirect, url_for, flash, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_login import LoginManager, UserMixin, login_user, logout_user, login_required, current_user
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime
import os
from flask_wtf import FlaskForm
from wtforms import StringField, PasswordField, SelectField, TextAreaField, FloatField, DateField, TimeField
from wtforms.validators import DataRequired, Email, EqualTo, Length

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'your-secret-key'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or 'sqlite:///database.db'
    SQLALCHEMY_TRACK_MODIFICATIONS = False

app = Flask(__name__)
app.config.from_object(Config)

db = SQLAlchemy(app)
login_manager = LoginManager(app)
login_manager.login_view = 'login'

class User(db.Model, UserMixin):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(200), nullable=False)
    role = db.Column(db.String(20), nullable=False)  # admin, technician, user
    
    # Relationships
    technician = db.relationship('Technician', backref='user', uselist=False)
    bookings = db.relationship('Booking', backref='user', lazy=True)

class Technician(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    service = db.Column(db.String(100), nullable=False)
    experience = db.Column(db.String(50), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    
    # Relationships
    listings = db.relationship('Listing', backref='technician', lazy=True)
    bookings = db.relationship('Booking', backref='technician', lazy=True)

class Listing(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    price = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    technician_id = db.Column(db.Integer, db.ForeignKey('technician.id'), nullable=False)
    
    # Relationships
    bookings = db.relationship('Booking', backref='listing', lazy=True)

class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.Date, nullable=False)
    time = db.Column(db.Time, nullable=False)
    address = db.Column(db.String(200), nullable=False)
    status = db.Column(db.String(20), default='pending')  # pending, confirmed, completed
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    listing_id = db.Column(db.Integer, db.ForeignKey('listing.id'), nullable=False)
    technician_id = db.Column(db.Integer, db.ForeignKey('technician.id'), nullable=False)

class LoginForm(FlaskForm):
    email = StringField('Email', validators=[DataRequired(), Email()])
    password = PasswordField('Password', validators=[DataRequired()])

class RegisterForm(FlaskForm):
    name = StringField('Name', validators=[DataRequired(), Length(min=3, max=50)])
    email = StringField('Email', validators=[DataRequired(), Email()])
    password = PasswordField('Password', validators=[DataRequired(), Length(min=6)])
    confirm_password = PasswordField('Confirm Password', validators=[DataRequired(), EqualTo('password')])
    role = SelectField('Role', choices=[('user', 'User'), ('technician', 'Technician')], validators=[DataRequired()])
    service = StringField('Service (for technicians)')
    experience = StringField('Experience (for technicians)')
    phone = StringField('Phone (for technicians)')

class ListingForm(FlaskForm):
    title = StringField('Title', validators=[DataRequired(), Length(min=3, max=100)])
    description = TextAreaField('Description', validators=[DataRequired()])
    price = FloatField('Price', validators=[DataRequired()])
    category = SelectField('Category', choices=[
        ('plumbing', 'Plumbing'),
        ('electrical', 'Electrical'),
        ('carpentry', 'Carpentry'),
        ('painting', 'Painting'),
        ('cleaning', 'Cleaning'),
        ('appliance', 'Appliance Repair')
    ], validators=[DataRequired()])

class BookingForm(FlaskForm):
    date = DateField('Date', validators=[DataRequired()])
    time = TimeField('Time', validators=[DataRequired()])
    address = TextAreaField('Address', validators=[DataRequired()])

@login_manager.user_loader
def load_user(user_id):
    return User.query.get(int(user_id))

# Routes
@app.route('/')
def index():
    return render_template('index.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    form = LoginForm()
    if form.validate_on_submit():
        user = User.query.filter_by(email=form.email.data).first()
        if user and check_password_hash(user.password, form.password.data):
            login_user(user)
            if user.role == 'admin':
                return redirect(url_for('admin_dashboard'))
            elif user.role == 'technician':
                return redirect(url_for('technician_dashboard'))
            else:
                return redirect(url_for('user_dashboard'))
        else:
            flash('Invalid email or password')
    return render_template('login.html', form=form)

@app.route('/register', methods=['GET', 'POST'])
def register():
    form = RegisterForm()
    if form.validate_on_submit():
        hashed_password = generate_password_hash(form.password.data, method='pbkdf2:sha256')
        new_user = User(
            name=form.name.data,
            email=form.email.data,
            password=hashed_password,
            role=form.role.data
        )
        db.session.add(new_user)
        db.session.commit()
        
        if form.role.data == 'technician':
            new_technician = Technician(
                user_id=new_user.id,
                service=form.service.data,
                experience=form.experience.data,
                phone=form.phone.data
            )
            db.session.add(new_technician)
            db.session.commit()
        
        flash('Registration successful')
        return redirect(url_for('login'))
    return render_template('register.html', form=form)

@app.route('/logout')
@login_required
def logout():
    logout_user()
    return redirect(url_for('index'))

# Admin Routes
@app.route('/admin/dashboard')
@login_required
def admin_dashboard():
    if current_user.role != 'admin':
        return redirect(url_for('index'))
    total_users = User.query.count()
    total_technicians = Technician.query.count()
    total_listings = Listing.query.count()
    total_bookings = Booking.query.count()
    return render_template('admin/dashboard.html', 
                         total_users=total_users,
                         total_technicians=total_technicians,
                         total_listings=total_listings,
                         total_bookings=total_bookings)

@app.route('/admin/users')
@login_required
def admin_users():
    if current_user.role != 'admin':
        return redirect(url_for('index'))
    users = User.query.all()
    return render_template('admin/users.html', users=users)

@app.route('/admin/technicians')
@login_required
def admin_technicians():
    if current_user.role != 'admin':
        return redirect(url_for('index'))
    technicians = Technician.query.all()
    return render_template('admin/technicians.html', technicians=technicians)

@app.route('/admin/listings')
@login_required
def admin_listings():
    if current_user.role != 'admin':
        return redirect(url_for('index'))
    listings = Listing.query.all()
    return render_template('admin/listings.html', listings=listings)

# Technician Routes
@app.route('/technician/dashboard')
@login_required
def technician_dashboard():
    if current_user.role != 'technician':
        return redirect(url_for('index'))
    technician = Technician.query.filter_by(user_id=current_user.id).first()
    listings = Listing.query.filter_by(technician_id=technician.id).all()
    bookings = Booking.query.filter_by(technician_id=technician.id).all()
    return render_template('technician/dashboard.html', 
                         technician=technician,
                         listings=listings,
                         bookings=bookings)

@app.route('/technician/listings')
@login_required
def technician_listings():
    if current_user.role != 'technician':
        return redirect(url_for('index'))
    technician = Technician.query.filter_by(user_id=current_user.id).first()
    listings = Listing.query.filter_by(technician_id=technician.id).all()
    return render_template('technician/listings.html', listings=listings)

@app.route('/technician/add_listing', methods=['GET', 'POST'])
@login_required
def technician_add_listing():
    if current_user.role != 'technician':
        return redirect(url_for('index'))
    form = ListingForm()
    if form.validate_on_submit():
        technician = Technician.query.filter_by(user_id=current_user.id).first()
        new_listing = Listing(
            title=form.title.data,
            description=form.description.data,
            price=form.price.data,
            category=form.category.data,
            technician_id=technician.id
        )
        db.session.add(new_listing)
        db.session.commit()
        flash('Listing added successfully')
        return redirect(url_for('technician_listings'))
    return render_template('technician/add_listing.html', form=form)

@app.route('/technician/bookings')
@login_required
def technician_bookings():
    if current_user.role != 'technician':
        return redirect(url_for('index'))
    technician = Technician.query.filter_by(user_id=current_user.id).first()
    bookings = Booking.query.filter_by(technician_id=technician.id).all()
    return render_template('technician/bookings.html', bookings=bookings)

@app.route('/technician/accept_booking/<int:booking_id>', methods=['POST'])
@login_required
def technician_accept_booking(booking_id):
    if current_user.role != 'technician':
        flash('Access denied')
        return redirect(url_for('index'))
    booking = Booking.query.get_or_404(booking_id)
    if booking.technician_id != Technician.query.filter_by(user_id=current_user.id).first().id:
        flash('You can only accept your own bookings')
        return redirect(url_for('technician_bookings'))
    if booking.status != 'pending':
        flash('Booking is not pending')
        return redirect(url_for('technician_bookings'))
    booking.status = 'confirmed'
    db.session.commit()
    flash('Booking accepted successfully')
    return redirect(url_for('technician_bookings'))

@app.route('/technician/reject_booking/<int:booking_id>')
@login_required
def technician_reject_booking(booking_id):
    if current_user.role != 'technician':
        flash('Access denied')
        return redirect(url_for('index'))
    booking = Booking.query.get_or_404(booking_id)
    if booking.technician_id != Technician.query.filter_by(user_id=current_user.id).first().id:
        flash('You can only reject your own bookings')
        return redirect(url_for('technician_bookings'))
    if booking.status != 'pending':
        flash('Booking is not pending')
        return redirect(url_for('technician_bookings'))
    booking.status = 'rejected'
    db.session.commit()
    flash('Booking rejected')
    return redirect(url_for('technician_bookings'))

# User Routes
@app.route('/user/dashboard')
@login_required
def user_dashboard():
    if current_user.role != 'user':
        return redirect(url_for('index'))
    bookings = Booking.query.filter_by(user_id=current_user.id).all()
    return render_template('user/dashboard.html', bookings=bookings)

@app.route('/user/search')
@login_required
def user_search():
    if current_user.role != 'user':
        return redirect(url_for('index'))
    category = request.args.get('category', '')
    listings = Listing.query.filter(Listing.category.contains(category)).all()
    return render_template('user/search.html', listings=listings, category=category)

@app.route('/user/booking/<int:listing_id>', methods=['GET', 'POST'])
@login_required
def user_booking(listing_id):
    if current_user.role != 'user':
        return redirect(url_for('index'))
    listing = Listing.query.get_or_404(listing_id)
    form = BookingForm()
    if form.validate_on_submit():
        new_booking = Booking(
            date=form.date.data,
            time=form.time.data,
            address=form.address.data,
            user_id=current_user.id,
            listing_id=listing.id,
            technician_id=listing.technician_id
        )
        db.session.add(new_booking)
        db.session.commit()
        flash('Booking successful')
        return redirect(url_for('user_dashboard'))
    return render_template('user/booking.html', form=form, listing=listing)

# API Routes
@app.route('/api/listings')
def api_listings():
    listings = Listing.query.all()
    return jsonify([{
        'id': listing.id,
        'title': listing.title,
        'description': listing.description,
        'price': listing.price,
        'category': listing.category,
        'technician': listing.technician.user.name
    } for listing in listings])

@app.route('/api/technicians')
def api_technicians():
    technicians = Technician.query.all()
    return jsonify([{
        'id': tech.id,
        'name': tech.user.name,
        'service': tech.service,
        'experience': tech.experience,
        'phone': tech.phone
    } for tech in technicians])

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)