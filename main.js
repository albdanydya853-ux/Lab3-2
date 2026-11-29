// ==================================================
// مشروع تطبيقي: تسجيل الطلاب
// يجمع موضوعات DOM وتعديل HTML والأحداث والنماذج
// افتح Console في أدوات المطور لمشاهدة النتائج
// ==================================================

// ==========================================
// الموضوع 11: اختيار عناصر DOM
// ==========================================

// getElementById() تختار عنصراً واحداً حسب id
const pageTitle = document.getElementById("page-title");
console.log("العنوان بواسطة getElementById:", pageTitle.textContent);

// getElementsByClassName() تعيد HTMLCollection حية حسب class
const noteElements = document.getElementsByClassName("page-note");
console.log("عدد عناصر page-note:", noteElements.length);

// getElementsByTagName() تعيد HTMLCollection حسب اسم الوسم
const paragraphs = document.getElementsByTagName("p");
console.log("عدد فقرات الصفحة:", paragraphs.length);

// querySelector() تختار أول عنصر يطابق محدد CSS
const firstCard = document.querySelector(".dom-demo-card");
console.log("أول بطاقة:", firstCard.textContent);

// querySelectorAll() تعيد NodeList بالعناصر المطابقة
const allCards = document.querySelectorAll(".dom-demo-card");
console.log("عدد البطاقات:", allCards.length);
allCards.forEach(function (card, index) {
    console.log("بطاقة رقم " + (index + 1) + ":", card.textContent);
});

// parentElement تعيد العنصر الأب للعنصر المحدد
console.log("العنصر الأب للعنوان:", pageTitle.parentElement.tagName);
// nextElementSibling تعيد العنصر الشقيق التالي
console.log("العنصر التالي للعنوان:", pageTitle.nextElementSibling.textContent);

// DOMContentLoaded يقع بعد تحليل HTML وبناء DOM
document.addEventListener("DOMContentLoaded", function () {
    console.log("حدث DOMContentLoaded: أصبحت عناصر الصفحة جاهزة.");
});

// ==========================================
// الموضوع 12: تعديل عناصر HTML
// ==========================================

const manipulationDemo = document.getElementById("manipulation-demo");

// textContent تقرأ النص أو تغيره دون تفسير HTML
manipulationDemo.textContent = "تم تحديث نص الحاوية باستخدام textContent";
console.log("textContent:", manipulationDemo.textContent);

// innerText تقرأ النص الظاهر للمستخدم
console.log("innerText:", manipulationDemo.innerText);

// innerHTML تقرأ HTML الداخلي؛ لا تضع فيها مدخلات المستخدم
manipulationDemo.innerHTML = "<strong>HTML ثابت كتبه المطور</strong>";
console.log("innerHTML الثابت:", manipulationDemo.innerHTML);

// createElement() تنشئ عقدة عنصر جديدة
const demoItem = document.createElement("p");
demoItem.textContent = "عنصر أنشأته باستخدام createElement";

// append() تضيف نصاً أو عنصراً إلى نهاية الحاوية
manipulationDemo.append(demoItem);

// prepend() تضيف نصاً أو عنصراً إلى بداية الحاوية
const firstDemoItem = document.createElement("span");
firstDemoItem.textContent = "بداية الحاوية — ";
manipulationDemo.prepend(firstDemoItem);

// appendChild() تضيف عقدة واحدة إلى نهاية الحاوية
const childDemoItem = document.createElement("span");
childDemoItem.textContent = " — أضيفت بواسطة appendChild";
manipulationDemo.appendChild(childDemoItem);

// setAttribute() تضبط خاصية HTML على عنصر
pageTitle.setAttribute("title", "عنوان توضيحي");

// getAttribute() تقرأ قيمة خاصية HTML
console.log("خاصية title:", pageTitle.getAttribute("title"));
// removeAttribute() تحذف خاصية HTML من العنصر
pageTitle.removeAttribute("title");
console.log("قيمة title بعد حذفها:", pageTitle.getAttribute("title"));

// classList.add() تضيف فئة CSS إلى العنصر
pageTitle.classList.add("project-title");

// classList.contains() تتحقق من وجود فئة
console.log("هل فئة project-title موجودة؟", pageTitle.classList.contains("project-title"));

// classList.remove() تحذف فئة CSS من العنصر
pageTitle.classList.remove("project-title");

// classList.toggle() تبدل وجود فئة CSS
pageTitle.classList.toggle("highlighted");

// replaceWith() تستبدل العنصر بعنصر آخر
const replaceTarget = document.createElement("span");
replaceTarget.textContent = "عنصر سيستبدل";
manipulationDemo.append(replaceTarget);

const replacement = document.createElement("span");
replacement.textContent = "عنصر بديل";
replaceTarget.replaceWith(replacement);
console.log("نتيجة replaceWith:", replacement.textContent);

// remove() تحذف العنصر من DOM
replacement.remove();
console.log("تم حذف العنصر التجريبي باستخدام remove()");

// ==========================================
// الموضوع 13: الأحداث Events
// ==========================================

const titleButton = document.getElementById("title-button");

// onclick تربط إجراءً واحداً بحدث النقر
titleButton.onclick = function () {
    console.log("نقر المستخدم على زر تغيير العنوان.");
};

// addEventListener() تضيف مستمعاً لحدث النقر
titleButton.addEventListener("click", function (event) {
    pageTitle.textContent = "تم تغيير العنوان عند النقر";
    console.log("نوع الحدث:", event.type);
    console.log("معرّف العنصر المستهدف:", event.target.id);
});

// addEventListener() تربط حدثاً بزر تعديل التنسيق
const styleButton = document.getElementById("style-button");
styleButton.addEventListener("click", function () {
    // style.color تغير لون النص مباشرة
    pageTitle.style.color = "blue";

    // classList.toggle() تضيف highlighted أو تحذفها
    pageTitle.classList.toggle("highlighted");

    console.log("لون العنوان:", pageTitle.style.color);
    console.log("العنوان يحتوي فئة highlighted:", pageTitle.classList.contains("highlighted"));
});

const studentNameField = document.getElementById("student-name");

// input يقع عند كل تغيير في قيمة حقل النص
studentNameField.addEventListener("input", function (event) {
    console.log("قيمة الاسم أثناء الكتابة:", event.target.value);
});

// change يقع عند اعتماد قيمة الحقل
studentNameField.addEventListener("change", function () {
    console.log("تم اعتماد الاسم:", studentNameField.value);
});

// keydown يقع عند ضغط مفتاح
studentNameField.addEventListener("keydown", function (event) {
    console.log("المفتاح المضغوط:", event.key);
});

// keyup يقع عند رفع المفتاح
studentNameField.addEventListener("keyup", function (event) {
    console.log("تم رفع المفتاح:", event.key);
});

const eventArea = document.getElementById("event-area");

// mouseover يقع عند دخول المؤشر إلى المنطقة
eventArea.addEventListener("mouseover", function () {
    console.log("دخل المؤشر إلى المنطقة.");
});

// mouseout يقع عند خروج المؤشر من المنطقة
eventArea.addEventListener("mouseout", function () {
    console.log("خرج المؤشر من المنطقة.");
});

// dblclick يقع عند النقر المزدوج
eventArea.addEventListener("dblclick", function () {
    console.log("حدث نقر مزدوج داخل المنطقة.");
});

// preventDefault() تمنع الانتقال الافتراضي للرابط
const exampleLink = document.getElementById("example-link");
exampleLink.addEventListener("click", function (event) {
    event.preventDefault();
    console.log("منعنا الانتقال إلى الرابط باستخدام preventDefault().");
});

const studentList = document.getElementById("student-list");
const sampleStudent = studentList.querySelector("li");
// children تعيد العناصر الأبناء، وfirstElementChild تعيد أول عنصر ابن
console.log("عدد الأبناء:", studentList.children.length);
console.log("أول عنصر في القائمة:", studentList.firstElementChild.textContent);

// مستمع الأب يوضح bubbling عند وصول الحدث إليه
studentList.addEventListener("click", function () {
    console.log("وصل حدث النقر إلى قائمة الطلاب.");
});

// stopPropagation() توقف انتقال الحدث من العنصر إلى الأب
sampleStudent.addEventListener("click", function (event) {
    console.log("تم النقر على الطالب التجريبي.");
    event.stopPropagation();
    console.log("أوقفنا انتشار هذا الحدث باستخدام stopPropagation().");
});

// event delegation: مستمع واحد يتعامل مع عناصر القائمة
studentList.addEventListener("click", function (event) {
    // matches() تتحقق من مطابقة العنصر لمحدد CSS
    if (event.target.matches("li")) {
        console.log("تفويض الحدث، نص العنصر:", event.target.textContent);
    }
});

// removeEventListener() تزيل المستمع باستخدام مرجع الدالة نفسه
function showSampleClick() {
    console.log("مستمع مؤقت للزر.");
}

titleButton.addEventListener("click", showSampleClick);
titleButton.removeEventListener("click", showSampleClick);

// ==========================================
// إضافة طالب تجريبي وتغيير القائمة
// ==========================================

const addSampleButton = document.getElementById("add-sample-button");
addSampleButton.addEventListener("click", function () {
    const newStudent = document.createElement("li");
    newStudent.className = "student-row";
    newStudent.textContent = "طالب أضيف بعد تحميل الصفحة";

    // append() تضيف العنصر في نهاية القائمة
    studentList.append(newStudent);
    console.log("أضفنا طالباً جديداً. عدد الطلاب:", studentList.children.length);
});

// ==========================================
// الموضوع 14: النماذج والتحقق من البيانات
// ==========================================

const studentForm = document.getElementById("student-form");

// load يقع بعد تحميل الصفحة ومواردها
window.addEventListener("load", function () {
    console.log("اكتمل تحميل صفحة مشروع تسجيل الطلاب.");
});

// submit يقع عند إرسال النموذج من الزر أو لوحة المفاتيح
studentForm.addEventListener("submit", function (event) {
    // preventDefault() تمنع إعادة تحميل الصفحة
    event.preventDefault();

    const nameField = document.getElementById("student-name");
    const emailField = document.getElementById("student-email");
    const numberField = document.getElementById("student-number");
    const ageField = document.getElementById("student-age");
    const agreementField = document.getElementById("terms-agreement");

    // trim() تحذف الفراغات من بداية النص ونهايته
    const studentName = nameField.value.trim();

    if (studentName.length < 3) {
        console.warn("الاسم مطلوب ويجب أن يحتوي على ثلاثة أحرف على الأقل.");
        nameField.reportValidity();
        return;
    }

    // checkValidity() تفحص مطابقة عناصر النموذج لقيود HTML
    if (!studentForm.checkValidity()) {
        console.warn("تعذر التسجيل: راجع الحقول المطلوبة وصيغها.");

        // reportValidity() تعرض رسالة التحقق الأصلية في المتصفح
        studentForm.reportValidity();
        console.log("حالة صلاحية النموذج:", studentForm.checkValidity());
        // validity.valid تعرض حالة صلاحية حقل بعينه
        console.log("هل حقل البريد صالح؟", emailField.validity.valid);
        return;
    }

    // value تقرأ قيمة حقل الإدخال
    const studentEmail = emailField.value.trim();
    const studentNumber = numberField.value.trim();
    const studentAge = Number(ageField.value);

    // checked تقرأ حالة مربع الاختيار
    const hasAgreed = agreementField.checked;

    // querySelector() تختار زر radio المحدد
    const selectedGender = document.querySelector('input[name="gender"]:checked');
    const gender = selectedGender ? selectedGender.value : "غير محدد";

    // FormData() تجمع قيم الحقول التي لديها name
    const formData = new FormData(studentForm);

    // get() تقرأ قيمة حقل بالاعتماد على name
    console.log("الاسم من FormData:", formData.get("name"));

    // entries() تمر على أزواج الاسم والقيمة
    for (const [fieldName, fieldValue] of formData.entries()) {
        console.log("حقل النموذج:", fieldName, "قيمته:", fieldValue);
    }

    const studentRecord = {
        name: studentName,
        email: studentEmail,
        studentNumber: studentNumber,
        age: studentAge,
        gender: gender,
        city: formData.get("city"),
        agreed: hasAgreed
    };

    console.log("سجل الطالب:", studentRecord);
    console.table([studentRecord]);

    // createElement() تنشئ صفاً جديداً لعرض سجل الطالب
    const studentRow = document.createElement("li");
    studentRow.className = "student-row";
    studentRow.setAttribute("data-student-id", studentNumber);

    // textContent تعرض بيانات المستخدم كنص آمن
    studentRow.textContent =
        studentName + " — " + studentEmail + " — الرقم الجامعي: " + studentNumber;

    // appendChild() تضيف الصف الجديد إلى القائمة
    studentList.appendChild(studentRow);

    console.log("تم تسجيل الطالب وإضافته إلى القائمة.");
});

// reset حدث يقع عند طلب إعادة النموذج إلى قيمه الابتدائية
studentForm.addEventListener("reset", function () {
    console.log("أعيدت حقول النموذج إلى القيم الافتراضية.");
});

const resetButton = document.getElementById("reset-button");
resetButton.addEventListener("click", function () {
    // reset() تعيد عناصر النموذج إلى قيمها الافتراضية
    studentForm.reset();
});
