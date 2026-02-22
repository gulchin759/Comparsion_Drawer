let div_job = document.querySelectorAll('.div-job');
let search_input = document.querySelector('#search-input');

// 1. Səhifə yüklənəndə yaddaşı yoxla
window.onload = () => {
    let memories = localStorage.getItem("select_jobs");
    if (memories) {
        let oldname = JSON.parse(memories);

        div_job.forEach(block => {
            let nowname = block.querySelector("h2").childNodes[0].textContent.trim();
            if (oldname.includes(nowname)) {
                block.querySelector(".btn").click();
            }
        });

        if (oldname.length > 0) {
            clear_all.style.display = "block";
        }


    }
};

// Detal icon hissəsi
div_job.forEach(block => {
    let detal_icon = block.querySelector('p:nth-child(7)');
    detal_icon.addEventListener('click', () => {
            clear_all.style.display = "none";
        div_job.forEach(elem => {
            elem.style.display = 'none';
        });

        block.style.display = 'block';
        block.style.position = "fixed";
        block.style.top = "50%";
        block.style.left = "50%";
        block.style.transform = "translate(-50%, -50%)";
        block.style.width = "70vw";
        block.style.display = "flex";
        search_input.style.display = 'none';
        block.querySelector(".text").style.display = 'block';
        detal_icon.style.display = 'none';
    });
});

let main_page = document.querySelector('ul li:nth-child(1)');
main_page.addEventListener('click', () => {
    window.location = 'index.html';
});

let btns = document.querySelectorAll('.btn');
let compared = document.querySelector('.compared');
let jobs = document.querySelector('.jobs');

let counter = 0;

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        let parent = btn.parentElement;

        if (btn.textContent == 'Seçilmiş') {
            let x_icon = parent.querySelector(".fa-x");
            if (x_icon) x_icon.remove();

            counter--;
            btn.textContent = 'Müqayisə et';

            if (counter === 0) {
                clear_all.style.display = "none";
            }

            // Vakansiyanı geri qaytarırıq
            jobs.append(parent);
            save_write();
            return;
        }

        if (counter < 3) {
            let del_icon = document.createElement("i");
            del_icon.className = "fa-solid fa-x";
            let h2_element = parent.querySelector("h2");
            h2_element.append(del_icon);

            compared.append(parent);
           

            counter++;
            btn.textContent = 'Seçilmiş';
             clear_all.style.display = "block";
            save_write();


            if (counter > 0) {
                clear_all.style.display = "block";
            }


            del_icon.addEventListener("click", (e) => {
                e.stopPropagation(); 
               
                parent.querySelector(".fa-x").remove();
                counter--;
                btn.textContent = 'Müqayisə et';
                jobs.append(parent);
                 if (counter === 0) {
                    clear_all.style.display = "none";
                }
                save_write();
            });
        } else {
            // Bildiriş hissəsi
            if (document.querySelector('#notfication')) {
                document.querySelector('#notfication').remove();
            }
            let notification_p = document.createElement('p');
            notification_p.textContent = "3 iş elanını müqayisə edə bilərsiniz.";
            notification_p.id = "notfication";
            document.body.append(notification_p);

            let div_ok = document.createElement('div');
            div_ok.id = "div-ok";
            div_ok.textContent = "Oldu";
            notification_p.append(div_ok);
            div_ok.addEventListener('click', () => {
                notification_p.remove();
            });
        }
    });
});

// Axtarış hissəsi
let not_serch = document.querySelector("#not-serch");
search_input.addEventListener("input", (e) => {
    
    let search_value = e.target.value.toLowerCase();
    let yes_or_no = false;

    div_job.forEach(block => {
        let job_name = block.querySelector("h2").textContent.toLowerCase();
        if (job_name.includes(search_value)) {
            block.style.display = "flex";
            block.style.gap = "1rem";
            yes_or_no = true;
        } else {
            block.style.display = "none";
        }
    });

    if(yes_or_no==false){
        not_serch.style.display =   "block";
    }else{
        not_serch.style.display =   "none";
    }
   
});

// Yaddaş funksiyası
function save_write() {
    let job_title = [];
    compared.querySelectorAll("h2").forEach(h2 => {
        let text = h2.childNodes[0].textContent.trim();
        job_title.push(text);
    });
    localStorage.setItem("select_jobs", JSON.stringify(job_title));
}




let clear_all = document.querySelector("#clear-all");

// "Hamısını təmizlə" funksiyası


clear_all.addEventListener("click", () => {
    let all_compared_jobs = compared.querySelectorAll(".div-job");

    all_compared_jobs.forEach(job => {
        let x_icon = job.querySelector(".fa-x");
        if (x_icon) x_icon.remove();

        let btn = job.querySelector(".btn");
        if (btn) btn.textContent = "Müqayisə et";

        jobs.append(job);
    });

    counter = 0;
    localStorage.removeItem("select_jobs");
    clear_all.style.display = "none"; 
});



// Funksionallıqlar

// 1)İstifadəçi “detalı bax” klik edərək vakansiya tələblərinə baxa bilər.
// Axtarış hissəsində istifadəçi vakansiya adını yazaraq axtarışa başlaya bilər. Nəticə olmadıqda isə “nəticə tapılmadı” yazısı çıxacaq.
// 2)İstifadəçi vakansiyaları “Müqayisə et” klik edərək müqayisə səhifəsinə əlavə edə bilər. Maksimum 3 vakansiya əlavə etmək olar. 3 vakansiya əlavə edildikdə isə bildiriş çıxacaq.
// 3)İstifadəçi “hamısını təmizlə” klik edərək seçilmiş vakansiyaları təmizləyə bilər və ya seçilmiş vakansiyalardan X ikonuna klik edərək tək-tək təmizləyə bilər.

// Görünüşlər
// 340–675px mobil görünüş
// 675–1024px tablet görünüş
// 1024px və yuxarı desktop görünüş