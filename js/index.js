var users;
var name_welcome = '';
user_name = document.getElementById('N')
pass_word = document.getElementById('PASS')
e_mail = document.getElementById('EM')
if (localStorage.getItem('Registers') == null) {
    users = []
}
else {
    users = JSON.parse(localStorage.getItem('Registers'))
}

function sign_up() {
    var ch = true;
    var obj = {
        username: user_name.value,
        email: e_mail.value,
        password: pass_word.value
    }
    ch = check_signUp()
    if (ch === 'msg2') {
        document.getElementById('msg').innerHTML = `<p class="text-danger fw-bold">email already exists</p>`
    }
    else if (ch === 'msg1') {
        document.getElementById('msg').innerHTML = `<p class="text-danger fw-bold">Incompete inputs</p>`
    }
    else {
        document.getElementById('msg').innerHTML = `<p class="text-success fw-bold">signed up successfuly</p>`
        users.push(obj)
        localStorage.setItem('Registers', JSON.stringify(users))
    }

}

function check_signUp() {
    if (e_mail.value === '' || user_name.value === '' || pass_word === '') {
        return 'msg1'
    }
    if (users.length != null) {
        for (var i = 0; i < users.length; i++) {
            if (e_mail.value === users[i].email) {
                return 'msg2';
            }
        }
    }

}
function check_login() {
    if (pass_word.value == '' || e_mail.value == '') {
        return 'msg2'
    }
    if (users.length != null) {
        for (var i = 0; i < users.length; i++) {
            if (e_mail.value === users[i].email && pass_word.value === users[i].password) {
                return i
            }
        }
    }
    return 'msg1';
}
function login() {
    var bool
    bool = check_login()
    if (bool === 'msg1') {
        document.getElementById('msg_login').innerHTML = `<p class="text-danger fw-bold">Invalid email or password</p>`

    }
    else if (bool == 'msg2') {
        document.getElementById('msg_login').innerHTML = `<p class="text-danger fw-bold">Incomplete inputs</p>`
    }
    else {
         var href = document.getElementById('login')
         var value = 'home.html'
         href.setAttribute('href', value)
         sessionStorage.setItem('user',users[bool].username)
    }
}
function display() {
            document.getElementById('wel').innerHTML = `<p class="h2">Welcome ${sessionStorage.getItem('user')}</p>`

}
window.onload=display()

