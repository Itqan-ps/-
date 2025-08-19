
// CloudConvert API Configuration
const CLOUDCONVERT_API_KEY = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiNzYxOTI3ODM4Yjc0MTNjZmQxZWE5ODBlOTE1ZGMzMmY3ZjVkYmY4OGI0OWY3MzQ4NWNjYTY5ZWJiODUxN2NkMjVlY2UxZmU2MjYxZTJiYjkiLCJpYXQiOjE3NTU2MDE5NDguODMzNywibmJmIjoxNzU1NjAxOTQ4LjgzMzcwMiwiZXhwIjo0OTExMjc1NTQ4LjgyODI5OCwic3ViIjoiNzI2OTU4NDciLCJzY29wZXMiOlsicHJlc2V0LnJlYWQiLCJwcmVzZXQud3JpdGUiLCJ3ZWJob29rLndyaXRlIiwid2ViaG9vay5yZWFkIiwidGFzay53cml0ZSIsInRhc2sucmVhZCIsInVzZXIud3JpdGUiLCJ1c2VyLnJlYWQiXX0.MBA3bTYpa-y0yha2CfOsGES369f9DyKre9T9TLMAIrzusVsoxk86vT2ZCBtiYKaIu3anq_1TmDhbIFsRkgMmZHs6B2rx-JFj8CpXTtQmoDspIcHxAO4bOikvB0keoJ4g-KGz38NDZZBXV0aid-H8oxaqqXgGXjbnB4H5uHShbSBK6iFVaY3waxLKMu7bP_ecwM8MFcTbHhZxtZytvKW8_bZabV10zd0FKoCflqudnL_a1fH7raxLGL2Ii3MV2SXeFCwmTQkE4pVSroJP8P7UZVr8BS7IUvuOiu77qQ0zYzJmadqhTNYRvAorMGRMdRDn9cohx68CABOUbulKHpPqbdSqNQxuaoMeFfOhpwpxwhP0ggapHy6vaOkrza3MjgAO6mo4FXjz6kRmywoDA3cj2l4C-_32ZZAOvy7X1G2JxeDwq9VtS5bVrZS9p7bD46dAPr7X0jbDtzu1IXIcQvsBFPyXz-BQZs8J_o0HRturU4du7FZjt14LD-Rn6pzbyGRNR6134pKeJWc14tTkdChBD44jnv0jl-PBmLONx97KFHU6eM9gq0LdhVWWfR_urku78yA0tyUvQVcmxJPgMSJOlvAaOLnLcNmCdYJ9bEMx0NTm52Ykygvno0EncF5GlkujmRJI1Y9Ndw7wZNGGB3tKjr5fIuOYzHRBkFmDUz4P6R4';
const CLOUDCONVERT_SANDBOX = false;

// دالة لإظهار أو إخفاء قائمة "اتصل بنا"
function toggleContactMenu(event) {
    event.preventDefault();
    const contactMenu = document.getElementById('contact-menu');
    if (contactMenu) {
        contactMenu.classList.toggle('hidden');
    }
}

// إخفاء القائمة عند النقر خارجها
document.addEventListener('click', function(event) {
    const contactMenu = document.getElementById('contact-menu');
    const contactLink = document.querySelector('a[onclick="toggleContactMenu(event)"]');
    
    if (contactMenu && contactLink && !contactMenu.contains(event.target) && !contactLink.contains(event.target)) {
        contactMenu.classList.add('hidden');
    }
});

        // دالة للتبديل بين الأقسام الرئيسية مع تأثيرات الانتقال
        let currentSectionId = 'hero-section'; 

        function showSection(newSectionId) {
            // حفظ القيمة الأصلية قبل التعديل
            const originalSectionId = newSectionId;
            
            // منع عرض قسم "تعرف علينا" والعودة للصفحة الرئيسية بدلاً من ذلك
            if (newSectionId === 'about-us-section') {
                newSectionId = 'hero-section';
            }
            
            if (currentSectionId === newSectionId) {
                return;
            }

            document.querySelectorAll('.main-section').forEach(section => {
                if (!section.classList.contains('hidden')) {
                    section.classList.add('animate-out');
                    section.addEventListener('animationend', function handler() {
                        section.classList.add('hidden');
                        section.classList.remove('animate-out');
                        section.removeEventListener('animationend', handler);
                    }, { once: true });
                } else {
                    section.classList.add('hidden');
                }
            });

            // إخفاء قسم الخدمات المميزة عند الانتقال لصفحات أخرى غير الرئيسية
            const servicesCards = document.getElementById('uiverse-cards');
            const servicesPreview = document.getElementById('services-preview');
            
            if (newSectionId !== 'hero-section') {
                if (servicesCards) servicesCards.style.display = 'none';
                if (servicesPreview) servicesPreview.style.display = 'none';
            } else {
                if (servicesCards) servicesCards.style.display = 'block';
                if (servicesPreview) servicesPreview.style.display = 'block';
            }

            // إخفاء قسم "تعرف علينا" في جميع الصفحات (استخدام القيمة الأصلية)
            const aboutUsSection = document.getElementById('about-us-section');
            if (aboutUsSection) {
                aboutUsSection.classList.add('hidden');
                aboutUsSection.style.display = 'none';
            }
            
            const newSection = document.getElementById(newSectionId);
            if (newSection) {
                setTimeout(() => {
                    newSection.classList.remove('hidden');
                    newSection.classList.add('animate-in');
                    currentSectionId = newSectionId;
                    
                    newSection.addEventListener('animationend', function handler() {
                        newSection.classList.remove('animate-in');
                        newSection.removeEventListener('animationend', handler);
                    }, { once: true });
                }, 100);
            }
        }

        // دالة لإظهار محتوى أداة معدل تراكمي محددة وتفعيل زرها
        function showGpaTool(toolContentId, clickedButton) {
            document.querySelectorAll('.gpa-tool-content').forEach(div => {
                div.classList.add('hidden');
            });

            document.querySelectorAll('.gpa-tool-button').forEach(button => {
                button.classList.remove('active-tool');
            });

            const selectedContent = document.getElementById(toolContentId);
            if (selectedContent) {
                selectedContent.classList.remove('hidden');
            }

            if (clickedButton) {
                clickedButton.classList.add('active-tool');
            }
        }

        // دالة لحفظ البيانات في Local Storage
        function saveData() {
            const prevGpaInput = document.getElementById('prev-gpa');
            const prevHoursInput = document.getElementById('prev-hours');
            const subjectRows = document.querySelectorAll('#subjects-container .subject-row');
            const subjects = [];

            subjectRows.forEach(row => {
                const hoursInput = row.querySelector('.subject-hours');
                const gradeInput = row.querySelector('.subject-grade');
                const isRepeatedCheckbox = row.querySelector('.is-repeated');
                const prevGradeInput = row.querySelector('.prev-grade');

                const hours = hoursInput ? hoursInput.value : '';
                const grade = gradeInput ? gradeInput.value : '';
                const isRepeated = isRepeatedCheckbox ? isRepeatedCheckbox.checked : false;
                const prevGrade = prevGradeInput ? prevGradeInput.value : '';

                subjects.push({ hours, grade, isRepeated, prevGrade });
            });
            const data = { 
                prevGpa: prevGpaInput ? prevGpaInput.value : '', 
                prevHours: prevHoursInput ? prevHoursInput.value : '', 
                subjects 
            };
            localStorage.setItem('gpa_data', JSON.stringify(data));
        }

        // دالة لتحميل البيانات من Local Storage عند فتح الصفحة
        function loadData() {
            const dataString = localStorage.getItem('gpa_data');
            if (dataString) {
                const data = JSON.parse(dataString);
                const prevGpaInput = document.getElementById('prev-gpa');
                const prevHoursInput = document.getElementById('prev-hours');

                if (prevGpaInput) prevGpaInput.value = data.prevGpa || '';
                if (prevHoursInput) prevHoursInput.value = data.prevHours || '';

                const container = document.getElementById('subjects-container');
                if (container) {
                    container.innerHTML = '';
                    
                    if (data.subjects && data.subjects.length > 0) {
                        data.subjects.forEach(subject => {
                            addSubjectRow(subject.hours, subject.grade, subject.isRepeated, subject.prevGrade);
                        });
                    } else {
                        createInitialSubjects();
                    }
                }
            } else {
                createInitialSubjects();
            }
        }

        // دالة لتحويل المعدل بين 100 و 4
        function convertGPA(value, type) {
            const gpa100Input = document.getElementById('gpa100');
            const gpa4Input = document.getElementById('gpa4');
            const resultElement = document.getElementById('gpa-result');

            if (value === '') {
                resultElement.textContent = '...';
                if (type === 'to4' && gpa4Input) {
                    gpa4Input.value = '';
                } else if (gpa100Input) {
                    gpa100Input.value = '';
                }
                return;
            }

            const val = parseFloat(value);
            if (isNaN(val)) {
                resultElement.textContent = 'يرجى إدخال رقم صالح.';
                return;
            }

            if (type === 'to4') {
                if (val < 0 || val > 100) {
                    resultElement.textContent = 'المعدل يجب أن يكون بين 0 و 100.';
                    if (gpa4Input) gpa4Input.value = '';
                    return;
                }
                const gpa4 = (val * 4) / 100;
                resultElement.textContent = `المعدل من 4 هو: ${gpa4.toFixed(2)}`;
                if (gpa4Input) gpa4Input.value = gpa4.toFixed(2);
            } else if (type === 'to100') {
                if (val < 0 || val > 4) {
                    resultElement.textContent = 'المعدل يجب أن يكون بين 0 و 4.';
                    if (gpa100Input) gpa100Input.value = '';
                    return;
                }
                const gpa100 = (val * 100) / 4;
                resultElement.textContent = `المعدل من 100 هو: ${gpa100.toFixed(2)}`;
                if (gpa100Input) gpa100Input.value = gpa100.toFixed(2);
            }
        }

        // دالة لحساب علامة المادة الكلية
        function calculateSubjectGrade() {
            const midtermInput = document.getElementById('midterm');
            const activityInput = document.getElementById('activity');
            const finalInput = document.getElementById('final');
            const resultElement = document.getElementById('grade-result');
            
            const midterm = parseFloat(midtermInput ? midtermInput.value : '');
            const activity = parseFloat(activityInput ? activityInput.value : '');
            const final = parseFloat(finalInput ? finalInput.value : '');
            
            if (isNaN(midterm) || midterm < 0 || midterm > 100 ||
                isNaN(activity) || activity < 0 || activity > 100 ||
                isNaN(final) || final < 0 || final > 100) {
                resultElement.textContent = 'يرجى إدخال قيم صالحة (0-100) لجميع الحقول.';
                resultElement.classList.add('text-red-600');
                return;
            } else {
                resultElement.classList.remove('text-red-600');
            }

            const total = (midterm * 0.45) + (activity * 0.10) + (final * 0.45);
            resultElement.textContent = `العلامة الكلية للمادة: ${total.toFixed(2)}`;
        }

        // دالة لحساب علامة النهائي المطلوبة
        function calculateFinalNeeded() {
            const midtermNeededInput = document.getElementById('midterm-needed');
            const activityNeededInput = document.getElementById('activity-needed');
            const totalNeededInput = document.getElementById('total-needed');
            const resultElement = document.getElementById('final-needed-result');

            const midterm = parseFloat(midtermNeededInput ? midtermNeededInput.value : '');
            const activity = parseFloat(activityNeededInput ? activityNeededInput.value : '');
            const totalNeeded = parseFloat(totalNeededInput ? totalNeededInput.value : '');

            if (isNaN(midterm) || midterm < 0 || midterm > 100 ||
                isNaN(activity) || activity < 0 || activity > 100 ||
                isNaN(totalNeeded) || totalNeeded < 0 || totalNeeded > 100) {
                resultElement.textContent = 'يرجى إدخال قيم صالحة (0-100) لجميع الحقول.';
                resultElement.classList.add('text-red-600');
                return;
            } else {
                resultElement.classList.remove('text-red-600');
            }

            const numerator = totalNeeded - (midterm * 0.45) - (activity * 0.10);
            const finalNeeded = numerator / 0.45;

            if (finalNeeded < 0) {
                resultElement.textContent = `تحتاج لعلامة ${finalNeeded.toFixed(2)} في النهائي، وهو أمر مستحيل. راجع علاماتك أو العلامة المطلوبة.`;
                resultElement.classList.add('text-red-600');
            } else if (finalNeeded > 100) {
                resultElement.textContent = `للأسف، لا يمكنك الوصول إلى هذه العلامة، تحتاج إلى ${finalNeeded.toFixed(2)} في النهائي.`;
                resultElement.classList.add('text-red-600');
            } else {
                resultElement.textContent = `العلامة التي تحتاجها في النهائي هي: ${finalNeeded.toFixed(2)}`;
                resultElement.classList.remove('text-red-600');
            }
        }
        
        // دالة لإضافة صف جديد للمادة مع إمكانية تحميل البيانات
        function addSubjectRow(hours = '3', grade = '', isRepeated = false, prevGrade = '') {
            const container = document.getElementById('subjects-container');
            if (!container) return;

            const newRow = document.createElement('div');
            // Modified for responsiveness: flex-col on mobile, flex-row on md screens and up
            newRow.className = 'subject-row flex flex-col md:flex-row md:items-center space-x-reverse mb-4 p-4 rounded-lg bg-gray-50 border border-gray-200';
            newRow.innerHTML = `
                <div class="flex-grow flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-4 md:space-x-reverse w-full"> <!-- Adjusted for mobile stacking -->
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 ml-2 text-gray-500 hidden md:block self-center">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div class="w-full md:w-1/3"> <!-- Full width on mobile -->
                        <label class="block text-gray-700 font-bold mb-2">الساعات</label>
                        <input type="number" class="subject-hours input-field" value="${hours}" oninput="saveData()" placeholder="عدد الساعات">
                    </div>
                    <div class="w-full md:w-1/3"> <!-- Full width on mobile -->
                        <label class="block text-gray-700 font-bold mb-2">العلامة</label>
                        <input type="number" class="subject-grade input-field" value="${grade}" oninput="saveData()" placeholder="العلامة">
                    </div>
                    <div class="w-full md:w-1/3 flex items-center mt-2 md:mt-0"> <!-- Adjusted for mobile stacking and margin -->
                        <input type="checkbox" class="is-repeated w-6 h-6 ml-2" ${isRepeated ? 'checked' : ''} onchange="togglePreviousGrade(this); saveData();">
                        <label class="text-gray-700 font-bold">مادة معادة؟</label>
                    </div>
                </div>
                <div class="prev-grade-input w-full md:w-1/4 ${isRepeated ? '' : 'hidden'} mt-2 md:mt-0"> <!-- Full width on mobile -->
                    <label class="block text-gray-700 font-bold mb-2">العلامة السابقة</label>
                    <input type="number" class="prev-grade input-field" value="${prevGrade}" oninput="saveData()" placeholder="">
                </div>
                <button onclick="removeSubjectRow(this)" class="bg-red-500 text-white rounded-full p-2 h-10 w-10 flex items-center justify-center hover:bg-red-600 transition-colors mt-4 md:mt-0 ml-4"> <!-- Adjusted margin top for mobile -->
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            `;
            container.appendChild(newRow);
        }

        // دالة لحذف صف المادة
        function removeSubjectRow(button) {
            const row = button.closest('.subject-row');
            if (row) {
                row.remove();
                saveData();
            }
        }

        // دالة لإظهار أو إخفاء حقل العلامة السابقة
        function togglePreviousGrade(checkbox) {
            const prevGradeInputDiv = checkbox.closest('.subject-row').querySelector('.prev-grade-input');
            if (prevGradeInputDiv) {
                if (checkbox.checked) {
                    prevGradeInputDiv.classList.remove('hidden');
                } else {
                    prevGradeInputDiv.classList.add('hidden');
                    const prevGradeInput = prevGradeInputDiv.querySelector('.prev-grade');
                    if (prevGradeInput) {
                        prevGradeInput.value = '';
                    }
                }
            }
        }

        // دالة لحساب المعدل التراكمي
        function calculateCumulativeGPA() {
            const prevGpaInput = document.getElementById('prev-gpa');
            const prevHoursInput = document.getElementById('prev-hours');
            
            const semesterGpaResultElement = document.getElementById('semester-gpa-result');
            const cumulativeGpaResultElement = document.getElementById('cumulative-gpa-result');
            const totalHoursResultElement = document.getElementById('total-hours-result');
            const errorMessageElement = document.getElementById('error-message');
            
            errorMessageElement.style.display = 'none';

            const prevGpa = parseFloat(prevGpaInput ? prevGpaInput.value : '');
            const prevHours = parseInt(prevHoursInput ? prevHoursInput.value : '');
            
            if (isNaN(prevGpa) || prevGpa < 0 || prevGpa > 100 ||
                isNaN(prevHours) || prevHours < 0) {
                errorMessageElement.textContent = 'يرجى إدخال معدل وساعات الفصل السابق بشكل صحيح (المعدل 0-100، الساعات ≥ 0).';
                errorMessageElement.style.display = 'block';
                semesterGpaResultElement.textContent = '...';
                cumulativeGpaResultElement.textContent = '...';
                totalHoursResultElement.textContent = '...';
                return;
            }

            let totalSemesterGradePoints = 0;
            let totalSemesterHours = 0;
            
            let newTotalGradePoints = prevGpa * prevHours;
            let newTotalHours = prevHours;

            const subjectRows = document.querySelectorAll('#subjects-container .subject-row');
            let hasInputError = false;

            subjectRows.forEach(row => {
                const hoursInput = row.querySelector('.subject-hours');
                const gradeInput = row.querySelector('.subject-grade');
                const isRepeatedCheckbox = row.querySelector('.is-repeated');
                const prevGradeInput = row.querySelector('.prev-grade');

                const hours = parseInt(hoursInput ? hoursInput.value : '');
                const grade = parseFloat(gradeInput ? gradeInput.value : '');
                const isRepeated = isRepeatedCheckbox ? isRepeatedCheckbox.checked : false;
                const prevGrade = parseFloat(prevGradeInput ? prevGradeInput.value : '');

                if (isNaN(hours) || hours <= 0 || isNaN(grade) || grade < 0 || grade > 100) {
                    errorMessageElement.textContent = 'يرجى التأكد من أن جميع الساعات والعلامات صالحة في جميع المواد (الساعات > 0، العلامات 0-100).';
                    errorMessageElement.style.display = 'block';
                    hasInputError = true;
                    return;
                }

                if (isRepeated && (isNaN(prevGrade) || prevGrade < 0 || prevGrade > 100)) {
                    errorMessageElement.textContent = 'يرجى إدخال العلامة السابقة بشكل صحيح (0-100) للمواد المعادة.';
                    errorMessageElement.style.display = 'block';
                    hasInputError = true;
                    return;
                }
                
                totalSemesterGradePoints += grade * hours;
                totalSemesterHours += hours;

                if (isRepeated) {
                    newTotalGradePoints = newTotalGradePoints - (prevGrade * hours) + (grade * hours);
                } else {
                    newTotalGradePoints += (grade * hours);
                    newTotalHours += hours;
                }
            });

            if (hasInputError) {
                semesterGpaResultElement.textContent = '...';
                cumulativeGpaResultElement.textContent = '...';
                totalHoursResultElement.textContent = '...';
                return;
            }

            if (totalSemesterHours > 0) {
                const semesterGPA = totalSemesterGradePoints / totalSemesterHours;
                semesterGpaResultElement.textContent = semesterGPA.toFixed(2);
            } else {
                semesterGpaResultElement.textContent = '...';
            }
            
            if (newTotalHours > 0) {
                const cumulativeGPA = newTotalGradePoints / newTotalHours;
                cumulativeGpaResultElement.textContent = cumulativeGPA.toFixed(2);
                totalHoursResultElement.textContent = `إجمالي الساعات المقطوعة أصبح ${newTotalHours} ساعة`;
            } else {
                cumulativeGpaResultElement.textContent = '...';
                totalHoursResultElement.textContent = '...';
            }
        }
        
        // دالة لإنشاء 6 صفوف مواد افتراضية
        function createInitialSubjects() {
            for (let i = 0; i < 6; i++) {
                addSubjectRow();
            }
        }

        // ----- Course Tree Logic -----

        const courseData = {
            "8150": { name: "Reading (I)", hours: "3", category: "أدب إنجليزي", level: "1", prereq: null, description: "مادة أساسية تهدف إلى تطوير مهارات القراءة والفهم باللغة الإنجليزية." },
            "8250": { name: "English Language Study Skills", hours: "3", category: "أدب إنجليزي", level: "1", prereq: null, description: "تُركز على تطوير استراتيجيات الدراسة الفعالة والمهارات الأكاديمية الأساسية في اللغة الإنجليزية." },
            "8153": { name: "Language Use", hours: "3", category: "أدب إنجليزي", level: "1", prereq: null, description: "تتناول الاستخدام العملي للغة الإنجليزية في سياقات مختلفة، مع التركيز على القواعد والمفردات." },
            "0114": { name: "اللغة الانجليزية (2)", hours: "3", category: "أدب إنجليزي", level: "1", prereq: null, description: "مساق عام لجميع التخصصات يركز على أساسيات اللغة الإنجليزية." },
            "8256": { name: "English Proficiency (1)", hours: "3", category: "أدب إنجليزي", level: "1", prereq: null, description: "مساق يهدف إلى تحسين مهارات اللغة الإنجليزية لدى الطلاب الفلسطينيين." },
            
            "8251": { name: "Reading (II)", hours: "3", category: "أدب إنجليزي", level: "2", prereq: "8150", description: "استكمال لمادة Reading I، مع نصوص أكثر تعقيداً وتركيز على القراءة التحليلية والنقدية." },
            "8252": { name: "Structure(I)", hours: "3", category: "أدب إنجليزي", level: "2", prereq: null, description: "دراسة معمقة لقواعد اللغة الإنجليزية الأساسية وبنية الجملة." },
            "8253": { name: "Writing(1)", hours: "3", category: "أدب إنجليزي", level: "2", prereq: null, description: "تهدف إلى تعليم المبادئ الأساسية للكتابة الأكاديمية، بما في ذلك كتابة المقالات." },
            "8254": { name: "Vocabulary", hours: "3", category: "أدب إنجليزي", level: "2", prereq: null, description: "توسيع المفردات الإنجليزية من خلال استكشاف الكلمات في سياقات مختلفة." },
            "8255": { name: "Listening Skills", hours: "3", category: "أدب إنجليزي", level: "2", prereq: null, description: "تنمية مهارات الاستماع الفعال باللغة الإنجليزية لفهم المحاضرات والمحادثات." },
            "8259": { name: "Communication Skills", hours: "3", category: "أدب إنجليزي", level: "2", prereq: null, description: "تحسين مهارات التواصل الشفوي والكتابي اللازمة في البيئة الأكاديمية والمهنية." },
            "8353": { name: "English Proficiency (2)", hours: "3", category: "أدب إنجليزي", level: "2", prereq: "8256", description: "يهدف هذا المساق إلى تحسين مهارات اللغة الإنجليزية لدى الطلاب من خلال موضوعات حديثة." },

            "8258": { name: "Phonetics & Pronunciation", hours: "3", category: "أدب إنجليزي", level: "3", prereq: null, description: "دراسة الأصوات في اللغة الإنجليزية ومهارات النطق الصحيح." },
            "8356": { name: "Writing(II)", hours: "3", category: "أدب إنجليزي", level: "3", prereq: "8253", description: "مادة متقدمة في الكتابة الأكاديمية، تشمل كتابة الأوراق البحثية والتقارير." },
            "8355": { name: "Literature(2):A Survey of English Lit.", hours: "3", category: "أدب إنجليزي", level: "3", prereq: "8352", description: "نظرة عامة على الأدب الإنجليزي عبر العصور المختلفة، من العصور الوسطى حتى العصر الحديث." },
            "8354": { name: "Structure(II)", hours: "3", category: "أدب إنجليزي", level: "3", prereq: "8252", description: "تحليل بنية الجمل المعقدة والقواعد المتقدمة في اللغة الإنجليزية." },
            "8351": { name: "Introduction to Linguistics", hours: "3", category: "أدب إنجليزي", level: "3", prereq: null, description: "مقدمة لدراسة اللغة علمياً، تشمل فروع علم اللغة المختلفة." },
            "8352": { name: "Literature(I):Literary Appreciation", hours: "3", category: "أدب إنجليزي", level: "3", prereq: null, description: "تُعلم الطلاب كيفية تحليل وفهم الأعمال الأدبية من خلال دراسة النصوص المختلفة." },
            "8452": { name: "Translation(I)", hours: "3", category: "أدب إنجليزي", level: "3", prereq: null, description: "مقدمة لمبادئ وتقنيات الترجمة النظرية والعملية." },
            "8359": { name: "Modern Short Fiction", hours: "3", category: "أدب إنجليزي", level: "3", prereq: "8352", description: "مادة مصممة لتدريب الطلاب على قراءة وتحليل وتقييم القصص القصيرة الحديثة." },
            "8357": { name: "English for Specific Purposes", hours: "3", category: "أدب إنجليزي", level: "3", prereq: "8251", description: "مقدمة لمفهوم اللغة الإنجليزية لأغراض محددة (ESP) وتطبيقاتها العملية." },
            "8358": { name: "Romantic Literature", hours: "3", category: "أدب إنجليزي", level: "3", prereq: "8352", description: "مقدمة للحركة الرومانسية في الشعر الإنجليزي، مع استعراض للشعراء الرومانسيين الرئيسيين." },

            "8459": { name: "Discourse Analysis", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8351", description: "دراسة كيفية استخدام اللغة في التواصل لفهم المعنى والسياق الاجتماعي." },
            "8499": { name: "مشروع التخرج", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8340", description: "مشروع بحثي مستقل يطبّق فيه الطالب المعارف والمهارات التي اكتسبها خلال دراسته." },
            "8458": { name: "Applied Linguistics", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8351", description: "تطبيق النظريات اللغوية في مجالات عملية مثل تعليم اللغة." },
            "8455": { name: "Twentieth Century American Literature", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8352", description: "استكشاف الأعمال الأدبية الأمريكية الكلاسيكية في القرن العشرين وتأثيراتها." },
            "8453": { name: "Translation(II)", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8452", description: "مادة متقدمة في الترجمة بين اللغتين العربية والإنجليزية." },
            "8451": { name: "Literature(III):The English Novel", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8352", description: "دراسة تاريخية وتحليلية للرواية الإنجليزية." },
            "8340": { name: "مناهج البحث الأدبي واللغوي", hours: "3", category: "أدب إنجليزي", level: "4", prereq: null, description: "يتناول المقرر مفهوم البحث اللغوي والأدبي ومناهجه، وإعداد خطة البحث وصفات الباحث المتميز." },
            "8454": { name: "Literature (IV) : Drama", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8352", description: "يهدف هذا المساق إلى تزويد الطلاب بالتدريب الكافي على قراءة وفهم وتقييم المسرحيات." },
            "8457": { name: "Modern Literary Criticism", hours: "3", category: "أدب إنجليزي", level: "4", prereq: "8451", description: "دراسة للنظرية الأدبية الحديثة والنقد الأدبي في القرن العشرين." },
            
            // NEW Education Courses based on provided data
            "5103": { name: "المناهج التربوي", hours: "3", category: "تربية", level: "1", prereq: null, description: "مادة أساسية تتناول مفاهيم وأسس المناهج التربوية." },
            "5114": { name: "علم النفس التربوي", hours: "3", category: "تربية", level: "1", prereq: null, description: "دراسة للمبادئ النفسية وتطبيقها في السياق التربوي." },
            
            // Corrected syntax for 5204
            "5204": { name: "طرائق التدريس والتدريب العامة", hours: "3", category: "تربية", level: "2", prereq: null, description: "مقدمة لأساليب وطرق التدريس والتدريب الفعالة." },

            "5300": { name: "تكنولوجيا التعليم", hours: "3", category: "تربية", level: "3", prereq: null, description: "استخدام الأدوات والتقنيات التكنولوجية في العملية التعليمية. (نظري 2 – عملي 1)" },
            "5301": { name: "إدارة الصف وتنظيمه", hours: "3", category: "تربية", level: "3", prereq: null, description: "تعلم مهارات إدارة البيئة الصفية وتنظيمها لخلق بيئة تعليمية فعالة." },
            "5320": { name: "القياس والتقويم في التعلم والتعليم", hours: "3", category: "تربية", level: "3", prereq: null, description: "دراسة مبادئ تصميم الاختبارات، وتحليل النتائج وتقييم الأداء التعليمي." },
            "5353": { name: "E.L.T Methodology (1)", hours: "3", category: "تربية", level: "3", prereq: null, description: "مقدمة لمنهجيات تدريس اللغة الإنجليزية. (نظري 2 – عملي 1)" },

            "5420": { name: "تربية عملية (1)", hours: "2", category: "تربية", level: "4", prereq: null, description: "تدريب ميداني وتطبيق عملي للمهارات التدريسية. (نظري 1 – عملي 1)" },
            "5425": { name: "تربية عملية (2)", hours: "2", category: "تربية", level: "4", prereq: "5420", description: "استكمال للتدريب الميداني مع تركيز أكبر على التطبيق العملي. (نظري 0 – عملي 3)" },
            "5450": { name: "E.L.T Methodology (2)", hours: "3", category: "تربية", level: "4", prereq: "5353", description: "مناهج متقدمة في تدريس اللغة الإنجليزية. (نظري 2 – عملي 1)" },

            // NEW Translation Courses based on provided data
            "8260": { name: "Introduction to Translation", hours: "3", category: "ترجمة", level: "1", prereq: null, description: "تغطية المفاهيم الأساسية لنظرية وممارسة الترجمة، وأنواعها المختلفة. (نظري 3)" },
            
            "8261": { name: "Media and Political Translation", hours: "3", category: "ترجمة", level: "2", prereq: "8260", description: "التركيز على ترجمة النصوص الإعلامية والسياسية. (نظري 2 + عملي 1)" },
            "8262": { name: "Legal Translation", hours: "3", category: "ترجمة", level: "2", prereq: "8260", description: "ترجمة النصوص القانونية والمصطلحات المرتبطة بها. (نظري 2 + عملي 1)" },
            "8263": { name: "Scientific and Technical Translation", hours: "3", category: "ترجمة", level: "2", prereq: "8260", description: "ترجمة النصوص العلمية والتقنية في مجالات مختلفة. (نظري 2 + عملي 1)" },

            "8363": { name: "Business and Economic Translation", hours: "3", category: "ترجمة", level: "3", prereq: "8260", description: "ترجمة النصوص التجارية والاقتصادية. (نظري 2 + عملي 1)" },
            "8364": { name: "Literary and Religious Translation", hours: "3", category: "ترجمة", level: "3", prereq: "8262", description: "ترجمة النصوص الأدبية والدينية مع مراعاة الجوانب الثقافية. (نظري 2 + عملي 1)" },
            "8365": { name: "Critical Writing & Criticism in Translation", hours: "3", category: "ترجمة", level: "3", prereq: "8260", description: "تطوير مهارات الكتابة النقدية والتحليل في مجال الترجمة. (نظري 2 + عملي 1)" },
            "8366": { name: "Interpreting (simultaneous, whispering, consecutive)", hours: "3", category: "ترجمة", level: "3", prereq: "8260", description: "تطوير مهارات الترجمة الشفوية بأنواعها المختلفة. (نظري 2 + عملي 1)" },
            
            "8463": { name: "Editing and Proofreading", hours: "3", category: "ترجمة", level: "4", prereq: "8260", description: "تعلم مهارات تحرير النصوص المترجمة ومراجعتها. (نظري 2 + عملي 1)" },
            "8464": { name: "Audiovisual Translation", hours: "3", category: "ترجمة", level: "4", prereq: "8260", description: "ترجمة الوسائط السمعية البصرية مثل الأفلام والمسلسلات. (نظري 2 + عملي 1)" },
            "8465": { name: "Modern Translation Technologies", hours: "3", category: "ترجمة", level: "4", prereq: "8260", description: "استكشاف أحدث التقنيات والأدوات المستخدمة في صناعة الترجمة. (نظري 2 + عملي 1)" }
        };

        const courseTreeContainer = document.getElementById('course-tree-view');
        const detailsPanel = document.getElementById('course-details-panel');
        const detailsTitle = document.getElementById('details-title');
        const detailsContent = document.getElementById('details-content');
        const searchInput = document.getElementById('course-search');
        let currentFocusedNode = null;

        // دالة لإظهار تفاصيل المادة في اللوحة الجانبية
        function showCourseDetails(courseId, highlight = false) {
            const course = courseData[courseId];
            if (!course) {
                detailsTitle.textContent = 'المادة غير موجودة';
                detailsContent.innerHTML = '<span class="text-red-500">لا يمكن العثور على تفاصيل هذه المادة.</span>';
                return;
            }

            detailsTitle.textContent = `${course.name} (${courseId})`;

            let contentHTML = `
                <div class="space-y-4">
                    <p class="text-lg font-medium"><span class="ml-2">📚</span> الفئة: <span class="font-bold">${course.category}</span></p>
                    <p class="text-lg font-medium"><span class="ml-2">🎓</span> المستوى: <span class="font-bold">${course.level}</span></p>
                    <p class="text-lg font-medium"><span class="ml-2">🕒</span> الساعات المعتمدة: <span class="font-bold">${course.hours}</span></p>
                    <p class="text-lg font-medium"><span class="ml-2">📝</span> الوصف الكامل: <br>${course.description}</p>
            `;

            if (course.prereq) {
                const prereqCourse = courseData[course.prereq];
                const prereqName = prereqCourse ? prereqCourse.name : 'غير معروف';
                contentHTML += `
                    <p class="text-lg font-medium"><span class="ml-2">🔗</span> المتطلب السابق: <br>
                        <a href="#" class="prereq-link" onclick="handlePrereqClick(event, '${course.prereq}')">
                            ${prereqName} (${course.prereq})
                        </a>
                    </p>
                `;
            } else {
                contentHTML += `<p class="text-lg font-medium"><span class="ml-2">🔗</span> المتطلب السابق: لا يوجد</p>`;
            }
            
            contentHTML += `
                    <div class="mt-6 text-center">
                        <button onclick="window.open('https://drive.google.com/drive/folders/1MVw5pf2e-zOtq51KimqrzuW2IgvssE0V?usp=drive_link', '_blank')" class="btn-primary inline-flex items-center">
                            <svg class="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm-2 16H6v-2h6v2zm4-4H6v-2h10v2zm0-4H6V8h10v2z"/>
                            </svg>
                            احصل على ملفات المادة
                        </button>
                    </div>
                </div>`;
            detailsContent.innerHTML = contentHTML;

            document.querySelectorAll('.course-node.active').forEach(node => node.classList.remove('active'));
            const selectedNode = document.getElementById(`node-${courseId}`);
            if (selectedNode) {
                selectedNode.classList.add('active');
                if (highlight) {
                    selectedNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        }

        // التعامل مع النقر على روابط المتطلبات السابقة
        function handlePrereqClick(event, courseId) {
            event.preventDefault();
            event.stopPropagation();
            showCourseDetails(courseId, true);
        }

        // دالة لتجميع المواد حسب الفئة ثم المستوى
        function groupCoursesByCategoryAndLevel(courses) {
            const categorizedCourses = {};
            for (const courseId in courses) {
                const course = courses[courseId];
                if (!categorizedCourses[course.category]) {
                    categorizedCourses[course.category] = {};
                }
                if (!categorizedCourses[course.category][course.level]) {
                    categorizedCourses[course.category][course.level] = [];
                }
                categorizedCourses[course.category][course.level].push(courseId);
            }
            return categorizedCourses;
        }

        // دالة لإنشاء وعرض شجرة المواد بناءً على الفئات والمستويات
        function renderCourseTree() {
            const categorizedCourses = groupCoursesByCategoryAndLevel(courseData);
            if (!courseTreeContainer) return;
            courseTreeContainer.innerHTML = '';
            
            const mainUl = document.createElement('ul');
            mainUl.setAttribute('role', 'tree');
            
            const categories = Object.keys(categorizedCourses).sort();

            categories.forEach(categoryName => {
                const categoryLi = document.createElement('li');
                categoryLi.id = `category-node-${categoryName.replace(/\s/g, '-')}`;
                categoryLi.classList.add('category-node', 'collapsed');
                categoryLi.setAttribute('role', 'treeitem');
                categoryLi.setAttribute('aria-expanded', 'false');
                categoryLi.setAttribute('tabindex', '-1');

                const categoryHeader = document.createElement('div');
                categoryHeader.className = 'category-header';
                categoryHeader.innerHTML = `
                    <span class="toggle-icon">▼</span>
                    فئة: ${categoryName}
                `;
                categoryHeader.onclick = () => toggleNode(categoryLi);
                categoryLi.appendChild(categoryHeader);

                const levelsUl = document.createElement('ul');
                levelsUl.className = 'nested';

                const levels = Object.keys(categorizedCourses[categoryName]).sort((a, b) => parseInt(a) - parseInt(b));
                
                levels.forEach(level => {
                    const levelLi = document.createElement('li');
                    levelLi.id = `level-node-${categoryName.replace(/\s/g, '-')}-${level}`;
                    levelLi.classList.add('level-node', 'collapsed');
                    levelLi.setAttribute('role', 'treeitem');
                    levelLi.setAttribute('aria-expanded', 'false');
                    levelLi.setAttribute('tabindex', '-1');

                    const levelHeader = document.createElement('div');
                    levelHeader.className = 'course-node level-header';
                    levelHeader.innerHTML = `
                        <span class="toggle-icon">▼</span>
                        المستوى ${level}
                    `;
                    levelHeader.onclick = () => toggleNode(levelLi);
                    levelLi.appendChild(levelHeader);

                    const coursesUl = document.createElement('ul');
                    coursesUl.className = 'nested';
                    
                    const sortedCourseIds = categorizedCourses[categoryName][level].sort((a, b) => a.localeCompare(b));

                    sortedCourseIds.forEach(courseId => {
                        const course = courseData[courseId];
                        const courseLi = document.createElement('li');
                        courseLi.id = `node-${courseId}`;
                        courseLi.setAttribute('role', 'treeitem');
                        courseLi.setAttribute('tabindex', '-1');
                        
                        const courseDiv = document.createElement('div');
                        courseDiv.className = 'course-node';
                        courseDiv.innerHTML = `
                            <span class="ml-2">📘</span>
                            ${courseId} - ${course.name}
                        `;
                        courseDiv.onclick = () => showCourseDetails(courseId);
                        
                        courseLi.appendChild(courseDiv);
                        coursesUl.appendChild(courseLi);
                    });

                    levelLi.appendChild(coursesUl);
                    levelsUl.appendChild(levelLi);
                });
                
                categoryLi.appendChild(levelsUl);
                mainUl.appendChild(categoryLi);
            });

            courseTreeContainer.appendChild(mainUl);
        }

        // دالة للتعامل مع توسيع وطوي العقد (تعمل لكل من عقد الفئة والمستوى)
        function toggleNode(liElement) {
            liElement.classList.toggle('expanded');
            if (liElement.classList.contains('expanded')) {
                liElement.classList.remove('collapsed');
                liElement.setAttribute('aria-expanded', 'true');
            } else {
                liElement.classList.add('collapsed');
                liElement.setAttribute('aria-expanded', 'false');
            }
        }

        // دالة لتوسيع/طوي جميع العقد
        function toggleExpandAll(expand) {
            const allNodes = document.querySelectorAll('.category-node, .level-node');
            allNodes.forEach(node => {
                if (expand) {
                    node.classList.remove('collapsed');
                    node.classList.add('expanded');
                    node.setAttribute('aria-expanded', 'true');
                } else {
                    node.classList.remove('expanded');
                    node.classList.add('collapsed');
                    node.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // دالة البحث المباشر
        // دالة البحث المباشر
function filterTree() {
    const query = searchInput.value.toLowerCase();
    const allCourseNodes = document.querySelectorAll('.course-node:not(.level-header)');

    allCourseNodes.forEach(node => {
        node.classList.remove('match');
    });

    if (query.trim() === '') {
        toggleExpandAll(false);
        return;
    }

    toggleExpandAll(false);

    for (const courseId in courseData) {
        const course = courseData[courseId];
        if (courseId.includes(query) || course.name.toLowerCase().includes(query)) {
            const courseLi = document.getElementById(`node-${courseId}`);
            if (courseLi) {
                const courseDiv = courseLi.querySelector('.course-node');
                if (courseDiv) {
                    courseDiv.classList.add('match');

                    const levelLi = courseLi.closest('.level-node');
                    if (levelLi) {
                        levelLi.classList.add('expanded');
                        levelLi.classList.remove('collapsed');
                        levelLi.setAttribute('aria-expanded', 'true');

                        const categoryLi = levelLi.closest('.category-node');
                        if (categoryLi) {
                            categoryLi.classList.add('expanded');
                            categoryLi.classList.remove('collapsed');
                            categoryLi.setAttribute('aria-expanded', 'true');
                        }
                    }
                }
            }
        }
    }
}
        
        // عند تحميل الصفحة، يتم تحميل البيانات من Local Storage
        window.addEventListener('DOMContentLoaded', function() {
            loadData();
            createInitialSubjects();
            renderCourseTree();
        });

        // دالة لإظهار محتوى أداة معدل تراكمي محددة وتفعيل زرها
        function showGpaTool(toolContentId, clickedButton) {
            document.querySelectorAll('.gpa-tool-content').forEach(div => {
                div.classList.add('hidden');
            });

            document.querySelectorAll('.gpa-tool-button').forEach(button => {
                button.classList.remove('active-tool');
            });

            const selectedContent = document.getElementById(toolContentId);
            if (selectedContent) {
                selectedContent.classList.remove('hidden');
            }

            if (clickedButton) {
                clickedButton.classList.add('active-tool');
            }
        }

        // دالة لحفظ البيانات في Local Storage
        function saveData() {
            const prevGpaInput = document.getElementById('prev-gpa');
            const prevHoursInput = document.getElementById('prev-hours');
            const subjectRows = document.querySelectorAll('#subjects-container .subject-row');
            const subjects = [];

            subjectRows.forEach(row => {
                const hoursInput = row.querySelector('.subject-hours');
                const gradeInput = row.querySelector('.subject-grade');
                const isRepeatedCheckbox = row.querySelector('.is-repeated');
                const prevGradeInput = row.querySelector('.prev-grade');

                const hours = hoursInput ? hoursInput.value : '';
                const grade = gradeInput ? gradeInput.value : '';
                const isRepeated = isRepeatedCheckbox ? isRepeatedCheckbox.checked : false;
                const prevGrade = prevGradeInput ? prevGradeInput.value : '';

                subjects.push({ hours, grade, isRepeated, prevGrade });
            });
            const data = { 
                prevGpa: prevGpaInput ? prevGpaInput.value : '', 
                prevHours: prevHoursInput ? prevHoursInput.value : '', 
                subjects 
            };
            localStorage.setItem('gpa_data', JSON.stringify(data));
        }

        // دالة لتحميل البيانات من Local Storage عند فتح الصفحة
        function loadData() {
            const dataString = localStorage.getItem('gpa_data');
            if (dataString) {
                const data = JSON.parse(dataString);
                const prevGpaInput = document.getElementById('prev-gpa');
                const prevHoursInput = document.getElementById('prev-hours');

                if (prevGpaInput) prevGpaInput.value = data.prevGpa || '';
                if (prevHoursInput) prevHoursInput.value = data.prevHours || '';

                const container = document.getElementById('subjects-container');
                if (container) {
                    container.innerHTML = '';
                    
                    if (data.subjects && data.subjects.length > 0) {
                        data.subjects.forEach(subject => {
                            addSubjectRow(subject.hours, subject.grade, subject.isRepeated, subject.prevGrade);
                        });
                    } else {
                        createInitialSubjects();
                    }
                }
            } else {
                createInitialSubjects();
            }
        }

        // دالة لتحويل المعدل بين 100 و 4
        function convertGPA(value, type) {
            const gpa100Input = document.getElementById('gpa100');
            const gpa4Input = document.getElementById('gpa4');
            const resultElement = document.getElementById('gpa-result');

            if (value === '') {
                resultElement.textContent = '...';
                if (type === 'to4' && gpa4Input) {
                    gpa4Input.value = '';
                } else if (gpa100Input) {
                    gpa100Input.value = '';
                }
                return;
            }

            const val = parseFloat(value);
            if (isNaN(val)) {
                resultElement.textContent = 'يرجى إدخال رقم صالح.';
                return;
            }

            if (type === 'to4') {
                if (val < 0 || val > 100) {
                    resultElement.textContent = 'المعدل يجب أن يكون بين 0 و 100.';
                    if (gpa4Input) gpa4Input.value = '';
                    return;
                }
                const gpa4 = (val * 4) / 100;
                resultElement.textContent = `المعدل من 4 هو: ${gpa4.toFixed(2)}`;
                if (gpa4Input) gpa4Input.value = gpa4.toFixed(2);
            } else if (type === 'to100') {
                if (val < 0 || val > 4) {
                    resultElement.textContent = 'المعدل يجب أن يكون بين 0 و 4.';
                    if (gpa100Input) gpa100Input.value = '';
                    return;
                }
                const gpa100 = (val * 100) / 4;
                resultElement.textContent = `المعدل من 100 هو: ${gpa100.toFixed(2)}`;
                if (gpa100Input) gpa100Input.value = gpa100.toFixed(2);
                            }
        }
// دالة تحويل الملفات باستخدام CloudConvert API
async function convertFile() {
    const fileInput = document.getElementById('file-input');
    const targetFormat = document.getElementById('convert-to').value;
    const progressContainer = document.getElementById('conversion-progress');
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    const downloadSection = document.getElementById('download-section');
    const downloadLink = document.getElementById('download-link');
    const qualityInfo = document.getElementById('quality-info');
    const fileSizeInfo = document.getElementById('file-size-info');
    const conversionTime = document.getElementById('conversion-time');
    
    if (!fileInput.files[0]) {
        alert('يرجى اختيار ملف أولاً');
        return;
    }
    
    const file = fileInput.files[0];
    
    // التحقق من حجم الملف (100MB كحد أقصى)
    if (file.size > 100 * 1024 * 1024) {
        alert('حجم الملف كبير جداً. الحد الأقصى 100MB');
        return;
    }
    
    // عرض حجم الملف
    const fileSizeMB = (file.size / (1024 * 1024)).toFixed(2);
    fileSizeInfo.textContent = `حجم الملف: ${fileSizeMB} MB`;
    
    try {
        // إظهار شريط التقدم مع تأثيرات
        progressContainer.classList.remove('hidden');
        progressContainer.classList.add('animate-fade-in');
        updateProgress(5, 'جاري إنشاء مهمة التحويل...');
        
        // إعدادات الجودة العالية حسب نوع الملف
        const getQualitySettings = (format) => {
            const settings = {
                pdf: {
                    pdf_a: false,
                    password: null,
                    merge: false,
                    optimize: 'print',
                    quality: 100,
                    dpi: 300
                },
                docx: {
                    password: null,
                    optimize_images: false,
                    embed_fonts: true
                },
                xlsx: {
                    password: null,
                    optimize: false
                },
                pptx: {
                    password: null,
                    optimize_images: false,
                    embed_fonts: true
                },
                jpg: {
                    quality: 95,
                    strip: false,
                    interlace: false
                },
                png: {
                    quality: 100,
                    strip: false,
                    interlace: false
                },
                mp4: {
                    video_codec: 'h264',
                    crf: 18,
                    preset: 'slow',
                    audio_codec: 'aac',
                    audio_bitrate: '320k'
                },
                mp3: {
                    audio_codec: 'mp3',
                    audio_bitrate: '320k',
                    audio_frequency: 44100
                }
            };
            return settings[format] || {};
        };
        
        const startTime = Date.now();
        
        // 1. إنشاء مهمة تحويل جديدة مع إعدادات الجودة العالية
        const qualitySettings = getQualitySettings(targetFormat);
        
        const createJobResponse = await fetch('https://api.cloudconvert.com/v2/jobs', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${CLOUDCONVERT_API_KEY}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                tasks: {
                    'import-file': {
                        operation: 'import/upload'
                    },
                    'convert-file': {
                        operation: 'convert',
                        input: 'import-file',
                        output_format: targetFormat,
                        options: {
                            ...qualitySettings,
                            optimize_for: 'quality',
                            color_space: 'rgb',
                            compression: 'lossless'
                        }
                    },
                    'export-file': {
                        operation: 'export/url',
                        input: 'convert-file'
                    }
                },
                tag: 'high-quality-conversion'
            })
        });
        
        if (!createJobResponse.ok) {
            const errorData = await createJobResponse.json();
            throw new Error(`فشل في إنشاء مهمة التحويل: ${errorData.message || 'خطأ غير معروف'}`);
        }
        
        const job = await createJobResponse.json();
        updateProgress(25, 'جاري رفع الملف...');
        
        // 2. رفع الملف
        const uploadTask = job.data.tasks.find(task => task.name === 'import-file');
        const formData = new FormData();
        
        Object.keys(uploadTask.result.form.parameters).forEach(key => {
            formData.append(key, uploadTask.result.form.parameters[key]);
        });
        formData.append('file', file);
        
        const uploadResponse = await fetch(uploadTask.result.form.url, {
            method: 'POST',
            body: formData
        });
        
        if (!uploadResponse.ok) {
            throw new Error('فشل في رفع الملف');
        }
        
        updateProgress(50, 'جاري تحويل الملف بجودة عالية...');
        
        // 3. انتظار اكتمال التحويل مع فترات انتظار أطول للجودة العالية
        let jobStatus;
        let attempts = 0;
        const maxAttempts = 60;
        
        do {
            await new Promise(resolve => setTimeout(resolve, 2500));
            jobStatus = await checkJobStatus(job.data.id);
            attempts++;
            
            if (jobStatus.data.status === 'processing') {
                const progress = Math.min(50 + (attempts * 1.5), 95);
                updateProgress(progress, 'جاري المعالجة بجودة عالية...');
            }
            
            if (attempts >= maxAttempts) {
                throw new Error('انتهت مهلة التحويل. يرجى المحاولة مرة أخرى.');
            }
            
        } while (jobStatus.data.status === 'waiting' || jobStatus.data.status === 'processing');
        
        if (jobStatus.data.status === 'finished') {
            const exportTask = jobStatus.data.tasks.find(task => task.name === 'export-file');
            const downloadUrl = exportTask.result.files[0].url;
            const fileSize = exportTask.result.files[0].size;
            
            const endTime = Date.now();
            const conversionDuration = ((endTime - startTime) / 1000).toFixed(1);
            
            updateProgress(100, 'تم التحويل بنجاح!');
            
            // عرض معلومات إضافية
            qualityInfo.textContent = `جودة عالية • ${targetFormat.toUpperCase()}`;
            conversionTime.textContent = `وقت التحويل: ${conversionDuration} ثانية`;
            
            downloadSection.classList.remove('hidden');
            downloadSection.classList.add('animate-fade-in');
            downloadLink.href = downloadUrl;
            downloadLink.download = `high_quality_${file.name.split('.')[0]}.${targetFormat}`;
            
            // حركة نجاح التحويل
            showSuccessAnimation();
            
        } else if (jobStatus.data.status === 'error') {
            const errorTask = jobStatus.data.tasks.find(task => task.status === 'error');
            const errorMessage = errorTask ? errorTask.message : 'خطأ غير معروف';
            throw new Error(`فشل في تحويل الملف: ${errorMessage}`);
        } else {
            throw new Error('فشل في تحويل الملف');
        }
        
    } catch (error) {
        console.error('خطأ في تحويل الملف:', error);
        alert('حدث خطأ أثناء تحويل الملف: ' + error.message);
        
        progressContainer.classList.add('hidden');
        downloadSection.classList.add('hidden');
    }
}

// دالة للتحقق من حالة المهمة
async function checkJobStatus(jobId) {
    const response = await fetch(`https://api.cloudconvert.com/v2/jobs/${jobId}`, {
        headers: {
            'Authorization': `Bearer ${CLOUDCONVERT_API_KEY}`
        }
    });
    
    if (!response.ok) {
        throw new Error('فشل في التحقق من حالة المهمة');
    }
    
    return await response.json();
}

function updateProgress(percentage, message) {
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    
    progressBar.style.width = `${percentage}%`;
    progressText.textContent = message;
    
    // تأثير التقدم السلس
    progressBar.style.transition = 'width 0.5s ease-in-out';
}

function showSuccessAnimation() {
    const successIcon = document.getElementById('success-icon');
    const downloadSection = document.getElementById('download-section');
    
    successIcon.classList.remove('hidden');
    successIcon.classList.add('animate-bounce');
    
    setTimeout(() => {
        successIcon.classList.remove('animate-bounce');
    }, 2000);
}

// دالة للتحقق من صيغة الملف المدعومة
function isFileSupported(file, targetFormat) {
    const supportedConversions = {
        'pdf': ['doc', 'docx', 'txt', 'html', 'jpg', 'png', 'rtf', 'odt'],
        'docx': ['pdf', 'txt', 'html', 'odt', 'rtf'],
        'xlsx': ['csv', 'pdf', 'ods', 'xls'],
        'pptx': ['pdf', 'ppt', 'odp'],
        'jpg': ['png', 'pdf', 'bmp', 'gif', 'tiff', 'webp'],
        'png': ['jpg', 'pdf', 'bmp', 'gif', 'tiff', 'webp'],
        'mp4': ['avi', 'mov', 'wmv', 'flv', 'mkv', 'webm'],
        'mp3': ['wav', 'flac', 'aac', 'ogg', 'm4a'],
        'zip': ['rar', '7z', 'tar', 'gz']
    };
    
    const fileExtension = file.name.split('.').pop().toLowerCase();
    return supportedConversions[targetFormat]?.includes(fileExtension) || false;
}