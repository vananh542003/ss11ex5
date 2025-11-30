let weight = Number(prompt('nhap can nang (kg) :'))

let heightcm = Number(prompt('Nhập chiều cao (cm) :'));
let height = heightcm/ 100;  

let bmi = weight / (height * height)


let result = "";

if (bmi < 18.5) 
    {
    result = 'Gầy';
} 
else if (bmi < 25) {
    result = 'Bình thường';
} 
else if (bmi < 30) {
    result = 'Thừa cân';
} 
else {
    result = 'Béo phì';
}
alert(`ket qua bmi cua ban la  ${result} `)