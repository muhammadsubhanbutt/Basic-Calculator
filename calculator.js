let shower = document.querySelector("#shower");
let keys = document.querySelectorAll(".number");
console.log(keys);
let count = 1;
console.log(keys[0].children);
keys.forEach((element) => {
  console.log(element);
  let eachClassNumberChildrens = element.children;
  console.log(eachClassNumberChildrens)
  for (const item of eachClassNumberChildrens) {
    let key = item.innerHTML;
    item.addEventListener("click", () => {
      calculator(key);
    });
  }
});
console.log(count);
const calculator = (key) => {
  console.log(key);
  if (key == "DC") {
    shower.innerHTML = shower.innerHTML.slice(
      [shower.innerHTML.length - shower.innerHTML.length],
      [shower.innerHTML.length - 1]
    );
  } else if (key == "C") {
    shower.textContent = "";
  } else if (key == "=") {
    let r = eval(shower.innerHTML);

    console.log(r);
    shower.innerHTML = r;
    console.log(++count);
  } else {
    if (count > 1) {
      console.log(count);
      if (
        key == "+" ||
        key == "-" ||
        key == "*" ||
        key == "/" ||
        key == "." ||
        key == "%"
      ) {
        shower.textContent += key;
        count = 1;
        console.log(count);
      } else {
        shower.textContent = key;
        count = 1;
      }
    } else {
      let q = (shower.textContent += key);
      console.log(q);
      count = 1;
    }
  }
};

// output NodeList(5) [div.number, div.number, div.number, div.number, div.number....]
// console.log(keys[0].children);
// console.log(keys.children.length)
// console.log(element.children.length)
// console.log(element.innerHTML)
// console.log(element.children)  // output : HTMLCollection(4) [p, p, p, p]
//    console.log(item.innerHTML)
// console.log(key)
// alert("vevef")
// console.log(shower)
// console.log('b',shower.innerHTML.length)
// console.log(
//   shower.innerHTML.slice(
//     [shower.innerHTML.length - shower.innerHTML.length],
//     [shower.innerHTML.length - 1]
//   )
// );
// console.log(shower.innerHTML);
// console.log(keys[1])
