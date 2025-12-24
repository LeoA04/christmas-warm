from flask import Flask, render_template, request

app = Flask(__name__, template_folder='../templates', static_folder='../static')

@app.route('/')
def home():
    # Get the 'name' from the URL, default to 'Friend' if empty
    name = request.args.get('name', 'Friend')
    
    # You can customize the message here
    message_body = "Sending you the warmest of wishes this Christmas. May your home be filled with laughter, your heart with love, and your days with joy."
    
    return render_template('index.html', name=name, message_body=message_body)

if __name__ == '__main__':
    app.run(debug=True)