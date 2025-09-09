class SignUpPage{

    get signUpText() { return $('h2#signup-form-fields')}
    get inputEmail() { return $('#email')}
    get inputPassword() { return $('#password')}
    get inputLogin() { return $('#login')}
    get checkbox() { return $('input[type="checkbox"]')}
   
    async sendEmail(){
        await this.inputEmail.setValue("example@i.ua")
    }
    async sendPassword(){
        await this.inputPassword.setValue("Password!")
    }
    async sendLogin(){
        await this.inputLogin.setValue("leonid_messivo")
    }  
    async clickOnCheckbox(){
        await this.checkbox.click()
    }   
}

export default new SignUpPage()