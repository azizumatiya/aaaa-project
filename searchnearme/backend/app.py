import os
import sqlite3
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

# --- એપ્લિકેશન સેટઅપ ---
app = Flask(__name__)
# ડેટાબેસ ફાઇલનું પાથ સેટ કરો
db_path = os.path.join(os.path.dirname(__file__), 'instance', 'directory.db')
# instance ફોલ્ડર સુનિશ્ચિત કરો કે તે અસ્તિત્વમાં હાજર છે
os.makedirs(os.path.dirname(db_path), exist_ok=True)

# --- CORS સક્ષમ કરો ---
# આ અમારા ફ્રન્ટએન્ડ (જે અલગ પોર્ટ/ડોમેન પર હશે) ને API કૉલ કરવાની મંજૂરી આપે છે
CORS(app, resources={r"/api/*": {"origins": "*"}})

# --- ડેટાબેસ હેલ્પર ફંક્શન્સ ---
def get_db_connection():
    """ડેટાબેસ સાથે જોડાણ મેળવે છે."""
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row  # પરિણામોને ડિક્શનરી જેવા રો તરીકે મેળવવા માટે
    return conn

def init_db():
    """ડેટાબેસ અને ટેબલ શરૂ કરે છે જો તે અસ્તિત્વમાં ન હોય."""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS listings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            group_name TEXT NOT NULL,
            category TEXT NOT NULL,
            address TEXT,
            phone TEXT,
            image_url TEXT,
            price_from INTEGER,
            tags TEXT, -- JSON string array
            latitude REAL,
            longitude REAL,
            description TEXT,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    # સીડ ડેટા ઉમેરવા માટેની ચકાસણી
    cursor.execute("SELECT COUNT(*) FROM listings")
    if cursor.fetchone()[0] == 0:
        print("Seeding database with initial data...")
        seed_data = [
            ('Savera Hostel', 'Living', 'Hostel', 'MG Road, Rajkot', '+91 98765 11111', 'https://source.unsplash.com/900x600/?hostel,building', 400, '["AC", "Mess", "WiFi"]', 22.3039, 70.8022, 'A comfortable hostel with modern amenities.'),
            ('Green Valley School', 'Education', 'School', 'School Road, Rajkot', '+91 98765 22222', 'https://source.unsplash.com/900x600/?school,education', 0, '["CBSE", "Playground"]', 22.3045, 70.8050, 'A reputed CBSE affiliated school.'),
            ('Metro Grocers', 'Shops', 'Grocery Shop', 'Market Street, Rajkot', '+91 98765 33333', 'https://source.unsplash.com/900x600/?grocery,store', 50, '["Fresh", "Organic"]', 22.3010, 70.8035, 'Your daily grocery store.'),
            ('QuickFix Electrician', 'Services', 'Electrician', 'Nana Mava, Rajkot', '+91 98765 44444', 'https://source.unsplash.com/900x600/?electrician,worker', 200, '["Emergency", "24/7"]', 22.3060, 70.8000, 'Reliable electrician services.'),
            ('TasteBuds Cafe', 'Food', 'Cafe', 'Kalawad Road, Rajkot', '+91 98765 55555', 'https://source.unsplash.com/900x600/?cafe,coffee', 150, '["WiFi", "Cozy"]', 22.3050, 70.8070, 'A cozy cafe perfect for meetings.'),
            ('City General Hospital', 'Healthcare', 'Hospital', 'Central Avenue, Rajkot', '+91 98765 66666', 'https://source.unsplash.com/900x600/?hospital,medical', 0, '["24/7", "Emergency"]', 22.3025, 70.8060, 'A multi-specialty hospital.')
        ]
        cursor.executemany('''
            INSERT INTO listings (title, group_name, category, address, phone, image_url, price_from, tags, latitude, longitude, description)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', seed_data)
        conn.commit()
        print("Database seeded successfully.")

    conn.close()

# --- API રૂટ્સ (Endpoints) ---

@app.route('/api/listings', methods=['GET'])
def get_listings():
    """બધી લિસ્ટિંગ્સ મેળવે છે, વૈકલ્પિક રીતે ફિલ્ટર સાથે."""
    group_filter = request.args.get('group')
    category_filter = request.args.get('category')
    address_filter = request.args.get('address')
    text_filter = request.args.get('text')

    conn = get_db_connection()
    cursor = conn.cursor()
    
    query = "SELECT * FROM listings WHERE 1=1"
    params = []

    if group_filter:
        query += " AND group_name LIKE ?"
        params.append(f"%{group_filter}%")
    if category_filter:
        query += " AND category LIKE ?"
        params.append(f"%{category_filter}%")
    if address_filter:
        query += " AND address LIKE ?"
        params.append(f"%{address_filter}%")
    if text_filter:
        query += " AND (title LIKE ? OR address LIKE ? OR phone LIKE ? OR category LIKE ?)"
        params.extend([f"%{text_filter}%"] * 4)

    # નવીમાં પહેલાં સોર્ટ કરો
    query += " ORDER BY created_at DESC"
    
    cursor.execute(query, params)
    listings = cursor.fetchall()
    conn.close()

    # SQLite રોને JSON-સરળ બનાવો
    result = [dict(ix) for ix in listings]
    # JSON ટેગ્સ સ્ટ્રિંગને પાછા એરેમાં ફેરવો
    for item in result:
        import json
        if item['tags']:
            try:
                item['tags'] = json.loads(item['tags'])
            except json.JSONDecodeError:
                item['tags'] = []
        else:
            item['tags'] = []
            
    return jsonify(result)

@app.route('/api/listings/<int:item_id>', methods=['GET'])
def get_listing(item_id):
    """ચોક્કસ ID દ્વારા એક લિસ્ટિંગ મેળવે છે."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM listings WHERE id = ?", (item_id,))
    listing = cursor.fetchone()
    conn.close()

    if listing is None:
        return jsonify({"error": "Listing not found"}), 404
        
    result = dict(listing)
    import json
    if result['tags']:
        try:
            result['tags'] = json.loads(result['tags'])
        except json.JSONDecodeError:
            result['tags'] = []
    else:
        result['tags'] = []
        
    return jsonify(result)

@app.route('/api/listings', methods=['POST'])
def add_listing():
    """નવી લિસ્ટિંગ ઉમેરે છે."""
    data = request.get_json()
    if not data or not data.get('title') or not data.get('group_name') or not data.get('category'):
        return jsonify({"error": "Missing required fields: title, group_name, category"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    
    # JSON ટેગ્સને સ્ટ્રિંગમાં કન્વર્ટ કરો
    tags_json = json.dumps(data.get('tags', []))

    cursor.execute('''
        INSERT INTO listings (title, group_name, category, address, phone, image_url, price_from, tags, latitude, longitude, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        data['title'],
        data['group_name'],
        data['category'],
        data.get('address'),
        data.get('phone'),
        data.get('image_url'),
        data.get('price_from'),
        tags_json,
        data.get('latitude'),
        data.get('longitude'),
        data.get('description')
    ))
    
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()

    # નવી ઉમેરાયેલી આઇટમ મેળવો અને પાછો રિટર્ન કરો
    return get_listing(new_id)

@app.route('/api/listings/<int:item_id>', methods=['PUT'])
def update_listing(item_id):
    """અસ્તિત્વમાં હાજર લિસ્ટિંગને અપડેટ કરે છે."""
    data = request.get_json()
    if not data:
        return jsonify({"error": "No data provided for update"}), 400

    conn = get_db_connection()
    cursor = conn.cursor()
    
    # અપડેટ કરવા માટેના ફીલ્ડ્સ એકત્ર કરો
    fields_to_update = []
    params = []
    
    for key in ['title', 'group_name', 'category', 'address', 'phone', 'image_url', 'price_from', 'latitude', 'longitude', 'description']:
        if key in data:
            fields_to_update.append(f"{key} = ?")
            params.append(data[key])
            
    if 'tags' in data:
        fields_to_update.append("tags = ?")
        params.append(json.dumps(data['tags']))

    if not fields_to_update:
        return jsonify({"error": "No valid fields to update"}), 400

    params.append(item_id)
    fields_to_update.append("updated_at = CURRENT_TIMESTAMP")

    query = f"UPDATE listings SET {', '.join(fields_to_update)} WHERE id = ?"
    
    cursor.execute(query, params)
    conn.commit()
    
    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"error": "Listing not found"}), 404
        
    conn.close()
    
    # અપડેટેડ આઇટમ મેળવો અને પાછો રિટર્ન કરો
    return get_listing(item_id)

@app.route('/api/listings/<int:item_id>', methods=['DELETE'])
def delete_listing(item_id):
    """અસ્તિત્વમાં હાજર લિસ્ટિંગને કાઢી નાખે છે."""
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM listings WHERE id = ?", (item_id,))
    conn.commit()
    
    if cursor.rowcount == 0:
        conn.close()
        return jsonify({"error": "Listing not found"}), 404
        
    conn.close()
    return jsonify({"message": "Listing deleted successfully"}), 200

# --- એપ્લિકેશન ચલાવવા માટેનો એન્ટ્રી પોઇન્ટ ---
if __name__ == '__main__':
    # એપ્લિકેશન શરૂ કરતાં પહેલાં ડેટાબેસ શરૂ કરો
    init_db()
    # ડિબગ મોડમાં એપ્લિકેશન ચલાવો
    app.run(debug=True, port=5000)