function S1(){
var n = prompt("یک عدد وارد کنید:");

if (n % 2 == 0) {
    alert("عدد زوج است");
}
else {
    alert("عدد فرد است");
    }
}

// ------------------------------------------------------------------
function S2(){
var n = prompt("یک عدد وارد کنید:");
var natije = 0;

for (var i = 0; i <= n; i++) {
    natije += i;
}

alert("مجموع اعداد :  " + natije);
}

// --------------------------------------------------------------
function S3() {
var n = prompt("عدد را وارد کنید:");
var natije = "";

for (var i = 1; i <= n; i++) {
    for (var j = 1; j <= i; j++) {
        natije += "*";
    }
    natije += "\n";
}

alert(natije);
}
// ------------------------------------------------------------
function S4() {
    var tedad = 0;

    for (var i = 0; i <= 100; i++) {
        if (i % 3 != 0 && i % 7 != 0) {
            tedad++;
        }
    }

    alert("تعداد اعداد بخش پذیر : " + tedad);
}