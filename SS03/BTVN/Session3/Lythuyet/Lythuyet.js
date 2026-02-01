console.log("Hello huy");


// vong lap biet trc so lan lap 
// for (bien khoi tao ; dieu kien ; cap nhat bien khoi tao)
for (let i = 0 ; i < 10 && j == 0; i++, j++){
    console.log(`hello huy lan thu ${i}`);
    i++;
    
}

// vòng lặp không biết trước số lần lăpk
// while và do... while
// while
let number = 0;
while (number <= 10) {
    if(number % 2 == 0) {
        console.log(`${number} là số chẵn`);
    }
    number++;
}
let pass;
let count = 0;
while(pass != "123") {
    pas = prompt("Nhập mật khẩu của bạn");
    console.log("Bạn đã nhập mật khẩu sai");
    count++;
    if (count == 3) {
        break;
    }
}
if (count == 3) {
    console.log("hết cứu");
} else {
    console.log("Bạn đã nhập đúng")
}

do {
    //code budy
} while (count == 3);

for (let khu = 0; khu < 5; khu++) {
    for (let ke = 0; ke < 5; ke++) {
        result = "";
        if((khu == 2 && ke == 3)) {
               result = "Có diệu ngồi"
        }
        console.log(`khu : ${khu} - Kệ : ${ke} (${result})`);
        
    }
}


let demo_number = 0;
for (let demo_number = 0; demo_number < 10; demo_number++){
    console.log(`Các số chẵn là ${demo_number}`);
    
}
