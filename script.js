const scroller = scrollama();

scroller
  .setup({
    step: "#scrolly .step",
    offset: 0.5,
    debug: false
  })
  .onStepEnter((response) => {
    console.log("进入第 " + response.element.dataset.step + " 屏");
  });

// ====== 计算器 ======
const cityData = {
  shanghai: { burial: 99900, funeral: 40000, monthlyIncome: 7363 },
  chengdu:  { burial: 60000, funeral: 35000, monthlyIncome: 4500 },
  sancity:  { burial: 20000, funeral: 30000, monthlyIncome: 3000 }
};

const selectEl = document.getElementById("city-select");
const resultEl = document.getElementById("result");

if (selectEl) {
  selectEl.addEventListener("change", function () {
    const key = this.value;
    if (!key || !cityData[key]) {
      resultEl.textContent = "选择一个城市，看看一场告别在你的账本上有多重。";
      return;
    }
    const d = cityData[key];
    const total = d.burial + d.funeral;
    const months = (total / d.monthlyIncome).toFixed(1);
    resultEl.textContent =
      "一场包含墓地的告别，约等于这个家庭 " + months +
      " 个月的可支配收入。也就是说，从今天起，这个家庭要不吃不喝 " +
      months + " 个月。";
  });
}