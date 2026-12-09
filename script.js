AOS.init({
    delay:400,
    duration:1000,
})

const words = [ 'Lets get started!', 'Creative design'];

gsap.to(".cursor", {
    opacity: 0,
    repeat: -1,
    yoyo: true,
    duration: 0.8,
    ease: "power2.inOut",
});

let tlMaster = gsap.timeline({ repeat: -1 });

words.forEach((word) => {
    let tlText = gsap.timeline({
        repeat: 1,
        yoyo: true,
        repeatDelay: 1,
    });
    tlText.to(".animated-text", { duration: 2, text: word, });
    tlMaster.add(tlText)
});






gsap.to("h3", {
    text: "Design for you",
    duration: 3,
    repeat: -1,
    repeatDelay: 1,
    ease: "power1.in",
    yoyo: true,
});

window.formbutton=window.formbutton||function(){(formbutton.q=formbutton.q||[]).push(arguments)};
  /* customize formbutton below*/     
  formbutton("create", {
    action: "https://formspree.io/f/xpzeewjw",
    title: "Do you have questions?",
    fields: [
      { 
        type: "email", 
        label: "Email:", 
        name: "email",
        required: true,
        placeholder: "your@email.com"
      },
      {
        type: "textarea",
        label: "Message:",
        name: "message",
        placeholder: "Your message",
      },
      { type: "submit" }      
    ],
    styles: {
      title: {
        backgroundColor: "green"
      },
      button: {
        backgroundColor: "green"
      }
    }
  });
