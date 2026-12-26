import { assess, samples } from "./contrast.mjs";
const byId = id => document.getElementById(id);
const sample = byId("sample");
const ink = byId("ink");
const paper = byId("paper");
const large = byId("large");
function describe(result) {
  return (result.pass ? "Pass" : "Fail") + " · " + result.ratio.toFixed(2) + ":1 (target " + result.target + ":1)";
}
function render() {
  const swatch = byId("swatch");
  swatch.style.color = ink.value;
  swatch.style.backgroundColor = paper.value;
  swatch.style.fontSize = large.checked ? "24px" : "16px";
  byId("result").textContent = describe(assess(ink.value,paper.value,large.checked));
}
function loadSample() {
  const pair = samples[Number(sample.value)];
  ink.value = pair.ink;
  paper.value = pair.paper;
  large.checked = false;
  render();
}
samples.forEach((pair, index) => {
  sample.add(new Option(pair.name, String(index)));
  if (index < 3) {
    const item = document.createElement("li");
    item.textContent = pair.name + " · " + pair.ink + " on " + pair.paper + " · " + describe(assess(pair.ink,pair.paper));
    byId("report").append(item);
  }
});
const custom = new Option("Custom pair","custom");
custom.disabled = true;
sample.add(custom);
sample.addEventListener("change",loadSample);
for (const control of [ink,paper]) control.addEventListener("input",() => {
  sample.value = "custom";
  render();
});
large.addEventListener("change",render);
loadSample();

const pairValues=document.createElement('p');
pairValues.id='pair-values';
const swap=document.createElement('button');
swap.type='button';
swap.textContent='Swap colors';
byId('controls').append(swap,pairValues);
function describePair(){pairValues.textContent=ink.value+' on '+paper.value;}
swap.onclick=()=>{
 [ink.value,paper.value]=[paper.value,ink.value];
 sample.value='custom';
 render();
 describePair();
};
sample.addEventListener('change',describePair);
for(const input of [ink,paper])input.addEventListener('input',describePair);
describePair();
