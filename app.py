# The main goal of this file is to handle the backend brain of the bot
# Flask is basically a tool used for allowing python to run websites & webservers


# This basically means to bring in all of our Flask tools I need to my python file
# Flask = creating the server 
# request = reading incoming messages
# jsonify = JSON(java script object noation) in particular jsonify is used for sending JSON responses back
# render_template = showing an HTML page
from flask import Flask, request, jsonify, render_template

# Means create my web app
app = Flask(__name__)

# Means when someone visits the homepage, show the webpage / render our html file
@app.route("/")
def home():
    return render_template("index.html")

# Means when the browser sends a chat message(JavaScript inside the webpage sends data to your Flask server), run this function
@app.route("/chat", methods = ["POST"])
def chat():

    # Read the JSON message from JavaScript
    data = request.get_json()           

    # Pull out the users actual message
    message = data.get("message")       

    # Creates the bots reply
    response = "You said: " + message   

    # Sends the bot reply back to the browser
    return jsonify({"response": response})

# Start the server when I run this file
if __name__ == "__main__":
    app.run(debug=True)