from flask import Flask, request, render_template

app = Flask(__name__)

# Configuração para recarregar template automaticamente
app.config['TEMPLATES_AUTO_RELOAD'] = True

@app.route('/')
def home():
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True, port=5000)  # Porta explícita para evitar conflitos