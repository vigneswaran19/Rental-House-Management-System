from flask import Flask, jsonify, request
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Vikey@19032001",
    database="rental_house_db"
)

@app.route("/")
def home():
    return "Rental House Management Backend Running!"


@app.route("/test-db")
def test_db():
    cursor = db.cursor()
    cursor.execute("SHOW TABLES")
    tables = cursor.fetchall()
    return jsonify(tables)


@app.route("/get-apartments")
def get_apartments():
    cursor = db.cursor(dictionary=True)
    cursor.execute("SELECT * FROM apartments")
    apartments = cursor.fetchall()
    return jsonify(apartments)


@app.route("/add-apartment", methods=["POST"])
def add_apartment():
    data = request.json
    cursor = db.cursor()

    sql = """
    INSERT INTO apartments
    (apartment_name, room_number, rent_amount, status)
    VALUES (%s, %s, %s, %s)
    """

    values = (
        data["name"],
        data["room"],
        data["rent"],
        data["status"]
    )

    cursor.execute(sql, values)
    db.commit()

    return jsonify({"message": "Apartment Added Successfully"})


@app.route("/add-tenant", methods=["POST"])
def add_tenant():
    data = request.json
    cursor = db.cursor()

    cursor.execute(
        """
        SELECT apartment_id FROM apartments
        WHERE apartment_name = %s OR room_number = %s
        LIMIT 1
        """,
        (data["apartment"], data["apartment"])
    )

    apartment = cursor.fetchone()

    if apartment is None:
        return jsonify({"message": "Apartment not found. Add apartment first."}), 400

    apartment_id = apartment[0]

    sql = """
    INSERT INTO tenants
    (tenant_name, phone, email, address, apartment_id, joining_date)
    VALUES (%s, %s, %s, %s, %s, CURDATE())
    """

    values = (
        data["name"],
        data["phone"],
        "",
        "",
        apartment_id
    )

    cursor.execute(sql, values)

    cursor.execute(
        """
        UPDATE apartments
        SET status = 'Occupied'
        WHERE apartment_id = %s
        """,
        (apartment_id,)
    )

    db.commit()

    return jsonify({"message": "Tenant Added Successfully"})


@app.route("/add-payment", methods=["POST"])
def add_payment():
    data = request.json
    cursor = db.cursor()

    cursor.execute(
        """
        SELECT tenant_id FROM tenants
        WHERE tenant_name = %s
        LIMIT 1
        """,
        (data["tenant"],)
    )

    tenant = cursor.fetchone()

    if tenant is None:
        return jsonify({"message": "Tenant not found. Add tenant first."}), 400

    tenant_id = tenant[0]

    sql = """
    INSERT INTO payments
    (tenant_id, amount, payment_month, payment_date, payment_status)
    VALUES (%s, %s, %s, CURDATE(), %s)
    """

    values = (
        tenant_id,
        data["amount"],
        data["month"],
        "Paid"
    )

    cursor.execute(sql, values)
    db.commit()

    return jsonify({"message": "Payment Added Successfully"})


if __name__ == "__main__":
    app.run(debug=True)