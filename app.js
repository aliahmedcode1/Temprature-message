var temp = +prompt("Enter the temperature ");

if (temp < 0) {
    console.log('Freezing cold!');
    

}else if (temp <= 15) {
    console.log('Cold weateher!');
    
}else if (temp < 30) {
    console.log('Pleasnt day!');
}else if (temp > 30) {
    console.log('Hot day!');
}else{
    console.log('invalid input');
}