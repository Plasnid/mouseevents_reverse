
// Assign our target ID to a variable for interactions
let myBoxes = document.querySelector("#boxes");
// the entire contents of the svg
let boxContents;

//our box children are held here
let orangeBox;
let greenBox;
let blueBox;

//our colour animations will be held here
let orangeAnim;
let blueAnim;
let greenAnim;

//our spin animations will be held here
let orangeSpinAnim;
let blueSpinAnim;
let greenSpinAnim;
//
console.log(myBoxes);
//listening to loading
myBoxes.addEventListener("load", init);

//what happens after loading occurs
function init(){
  console.log("the boxes have loaded");
  boxContents = this.contentDocument;
  console.log(boxContents);
  // orangeBox, blueBox, greenBox
  console.log(boxContents.querySelector("#orangeBox"));
  orangeBox = boxContents.querySelector("#orangeBox>rect");
  //
  orangeAnim = addColourFade(orangeBox);
  orangeSpinAnim = addSpinAnim(orangeBox);
  startMouseListeners(orangeBox, orangeAnim, orangeSpinAnim);
}
//adding mouse listeners
function startMouseListeners(targEl, targAnim, targSpinAnim){
  targEl.addEventListener("mouseenter", function(){
  console.log("I like this cheese!");
  console.log(targAnim);
  targAnim.play();
  targSpinAnim.play();
});
targEl.addEventListener("mouseleave", function(){
    console.log("this cheese is actually bad");
    targAnim.reverse();
    targSpinAnim.reverse();
  });
}
//adding animations
//a colour animation
function addColourFade(animEl){
  let colAnim = gsap.to(animEl,{
    duration: 2,
    fill: "#fefefe",
    paused: true
  });
  return colAnim;
};
//a motion animation
function addSpinAnim(targEl){
  // Set transform origin to center
  gsap.set(targEl, {
    transformOrigin: "center"
  });
  // Assign GSAP animation to a variable
  let boxRotate = gsap.to(targEl, {
    duration: 2,
    rotate: 360,
    ease: "linear",
    repeat: -1,
    // Make sure it starts paused otherwise it will animated when the page loads
    paused: true
  });
  return boxRotate;
}