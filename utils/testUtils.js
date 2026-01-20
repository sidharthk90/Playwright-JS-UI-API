class testUtils{

    generateRandomString(length) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        const charactersLength = characters.length;
    
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * charactersLength);
            result += characters.charAt(randomIndex);
        }
    
        return result;
    }

    generateRandomNumber(length) {
        if (length <= 0) {
            throw new Error('Length must be greater than 0.');
        }
    
        const firstDigit = 1 + Math.floor(Math.random() * 8); 
    
        let result = firstDigit.toString();
    
        for (let i = 1; i < length; i++) {
            const randomDigit = Math.floor(Math.random() * 10);
            result += randomDigit;
        }
    
        return parseInt(result, 10);
    }

}

module.exports = { testUtils }