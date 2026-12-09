

var tl = gsap.timeline({ repeat: -1 });
tl.from("#line", { scaleX: 0, transformOrigin: "right center" });
tl.from("#upper", { duration: 0.75, y: 30 }, "text");
tl.from("#lower", { duration: 0.75, y: -30 }, "text");
tl.to("#line, #upper, #lower", { duration: 1, opacity: 0, ease:"none" }, "+=2");


gsap.to(".header", {y: 10, ease: "bounce", duration: 3})
gsap.from(".link", {opacity: 0, duration: 3, delay: 1, stagger:0.6})
gsap.from(".takt", {y: 30, duration: 1, opacity: 0})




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


  