from flask import Flask, render_template

app = Flask(__name__)

@app.route('/')
def accueil():
    return render_template("index.html")


@app.route('/voter')
def voter():
    return render_template("voter.html")


@app.route('/form')
def form():
    return render_template("form.html")


@app.route('/resultat')
def resultat():
    return render_template("resultat.html")

@app.route('/user')
def user():
    return render_template("user.html")


@app.route('/login')
def login():
    return render_template("login.html")


if __name__ == '__main__':
    app.run(debug=True)
