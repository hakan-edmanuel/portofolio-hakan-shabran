// ===============================
// PORTFOLIO - IMANUEL HUTAGAOL
// ===============================

console.log("Portfolio Loaded Successfully");

// Navbar berubah saat scroll

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(0,0,0,0.95)";
        navbar.style.padding = "15px 70px";

    } else {

        navbar.style.background = "rgba(0,0,0,0.75)";
        navbar.style.padding = "20px 70px";

    }

});

// Smooth Animation saat muncul

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach((el)=>{

    observer.observe(el);

});

// Counter Animation

const counters = document.querySelectorAll(".card h2");

counters.forEach(counter=>{

    const target = counter.innerText;

    if(isNaN(parseInt(target))) return;

    let count = 0;

    const update = ()=>{

        const increment = Math.ceil(target/60);

        count += increment;

        if(count>=target){

            counter.innerText = target;

        }else{

            counter.innerText = count;

            requestAnimationFrame(update);

        }

    }

    update();

});

// Typing Effect

const hero = document.querySelector("header p");

const text = hero.innerText;

hero.innerText="";

let i=0;

function typing(){

    if(i<text.length){

        hero.innerHTML += text.charAt(i);

        i++;

        setTimeout(typing,30);

    }

}

typing();

// Tombol Back To Top

const topButton=document.createElement("button");

topButton.innerHTML="⬆";

document.body.appendChild(topButton);

topButton.style.position="fixed";

topButton.style.bottom="30px";

topButton.style.right="30px";

topButton.style.width="55px";

topButton.style.height="55px";

topButton.style.borderRadius="50%";

topButton.style.border="none";

topButton.style.background="#d4af37";

topButton.style.cursor="pointer";

topButton.style.display="none";

topButton.style.fontSize="20px";

window.addEventListener("scroll",()=>{

    if(window.scrollY>300){

        topButton.style.display="block";

    }else{

        topButton.style.display="none";

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// Footer Year

const footer=document.querySelector("footer");

footer.innerHTML += "<br><br>Designed with ❤️ and Faith.";