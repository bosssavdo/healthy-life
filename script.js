function generatePlan() {
    const gender = document.getElementById('gender').value;
    const age = parseInt(document.getElementById('age').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const activity = parseFloat(document.getElementById('activity').value);

    if (!age || !weight || !height) {
        alert("Iltimos, barcha ma'lumotlarni to'ldiring!");
        return;
    }

    // 1. BMI Hisoblash
    const bmi = (weight / ((height / 100) * (height / 100))).toFixed(1);
    document.getElementById('res-bmi').innerText = bmi;

    // 2. BMR (Kunlik asosiy energiya) - Mifflin-St Jeor Formulada
    let bmr;
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // 3. TDEE (Jami kunlik kaloriya)
    const tdee = Math.round(bmr * activity);
    document.getElementById('res-calories').innerText = tdee + " kkal";

    // 4. Planlarni chiqarish
    const dietDiv = document.getElementById('diet-content');
    const workoutDiv = document.getElementById('workout-content');
    
    // Natija oynasini ko'rsatish
    document.getElementById('plan-result').style.display = 'block';
    window.scrollTo({ top: document.getElementById('plan-result').offsetTop - 100, behavior: 'smooth' });

    // Dieta va Trenirovka mantiqi
    let dietText = "";
    let workoutText = "";

    if (bmi < 18.5) {
        dietText = `
            <p>Vazn yig'ish uchun kuniga <strong>${tdee + 300} kkal</strong> iste'mol qiling.</p>
            <p><strong>Nonushta:</strong> 3 ta tuxum, yong'oq va suli yormasi.</p>
            <p><strong>Tushlik:</strong> Go'shtli ovqatlar, guruch va ko'proq sabzavotlar.</p>
            <p><strong>Kechki:</strong> Tvorog yoki sutli mahsulotlar, banan.</p>
            <p><strong>Maslahat:</strong> Ovqat oralig'ida yengil tamaddi qilib turing.</p>
        `;
        workoutText = `
            <p>Mushak massasini oshirishga qarating.</p>
            <p>Haftada 3 kun og'ir bo'lmagan gantellar bilan mashq.</p>
            <p>Ko'proq dam olish va uyquga e'tibor bering.</p>
            <p>Kardio (yugurish) mashqlarini kamaytiring.</p>
        `;
    } else if (bmi < 25) {
        dietText = `
            <p>Vazningizni saqlash uchun <strong>${tdee} kkal</strong> tavsiya etiladi.</p>
            <p><strong>Nonushta:</strong> Tuxumli omlet, mevalar, qahva.</p>
            <p><strong>Tushlik:</strong> Baliq yoki tovuq, grechka va salat.</p>
            <p><strong>Kechki:</strong> Yengil sabzavotli ragu yoki qatiq.</p>
            <p><strong>Tavsiya:</strong> To'g'ri balansni saqlang.</p>
        `;
        workoutText = `
            <p>Sog'lom tonusda qolish uchun mashqlar.</p>
            <p>Har kuni 30 daqiqa tez yurish yoki yugurish.</p>
            <p>Haftada 2 marta umumiy jismoniy tayyorgarlik mashqlari.</p>
            <p>Turnik va brusda mashq qilish tavsiya etiladi.</p>
        `;
    } else {
        dietText = `
            <p>Vazn tashlash uchun kuniga <strong>${tdee - 500} kkal</strong> dan oshmang.</p>
            <p><strong>Nonushta:</strong> Faqat qaynatilgan tuxum, bodring va ko'k choy.</p>
            <p><strong>Tushlik:</strong> Bug'da pishgan tovuq, ko'p miqdorda ko'katlar va salatlar.</p>
            <p><strong>Kechki:</strong> FAQAT kefir yoki yengil salat, 18:00 dan keyin ovqatlanmang.</p>
            <p><strong>Muhim:</strong> Shakar va xamirli ovqatlardan voz keching!</p>
        `;
        workoutText = `
            <p>Yog' erishini tezlashtirish rejasi.</p>
            <p>Har kuni kamida 45 daqiqa faol yurish yoki yugurish (Kardio).</p>
            <p>Planka mashqini kunda 3-4 marta bajarish.</p>
            <p>Pres va tizza bilan ishlash mashqlari (Burpess).</p>
        `;
    }

    dietDiv.innerHTML = dietText;
    workoutDiv.innerHTML = workoutText;
}
