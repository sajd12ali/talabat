import { useState } from "react";

function Truk() {
  const [shawrmaQty, setShawrmaQty] = useState(0);
  const [shawrmaMeel, setShawrmaMeel] = useState(0);
  const [krspyQty, setKrspyQty] = useState(0);
  const [gengerQty, setGengerQty] = useState(0);
  const [gengerMeel, setGengerMeel] = useState(0);
  const [checkenFryzQty, setCheckenFryzQty] = useState(0);
  const [hamburgerQty, setHamburgerQty] = useState(0);

  const [bebsiQty, setBebsiQty] = useState(0);
  const [juiceQty, setJuiceQty] = useState(0);
  const [waterQty, setWaterQty] = useState(0);

  const [breadQty, setBreadQty] = useState(0);
  const [sauceQty, setSauceQty] = useState(0);
  const [chipsQty, setChipsQty] = useState(0);

  const [totalShawrma, setTotalShawrma] = useState(0);
  const [totalShawrmaMeel, setTotalShawrmaMeel] = useState(0);
  const [totalKrspy, setTotalKrspy] = useState(0);
  const [totalGenger, setTotalGenger] = useState(0);
  const [totalGengerMeel, setTotalGengerMeel] = useState(0);
  const [totalCheckenFryz, setTotalCheckenFryz] = useState(0);
  const [totalHamburger, setTotalHamburger] = useState(0);

  const [totalBebsi, setTotalBebsi] = useState(0);
  const [totalJuice, setTotalJuice] = useState(0);
  const [totalWater, setTotalWater] = useState(0);
  const [totalBread, setTotalBread] = useState(0);
  const [totalSauce, setTotalSauce] = useState(0);
  const [totalChips, setTotalChips] = useState(0);

  const shawrmaPrice = 2000;
  const shawrmaMeelPrice = 2500;
  const krspyPrice = 2500;
  const gengerPrice = 2000;
  const gengerMeelPrice = 2500;
  const checkenFryzPrice = 3500;
  const hamburgerPrice = 1500;

  const bebsiPrice = 500;
  const juicePrice = 600;
  const waterPrice = 400;

  const breadPrice = 100;
  const saucePrice = 200;
  const chipsPrice = 1000;

  const currentTotal =
    shawrmaQty * shawrmaPrice +
    shawrmaMeel * shawrmaMeelPrice +
    krspyQty * krspyPrice +
    gengerQty * gengerPrice +
    gengerMeel * gengerMeelPrice +
    checkenFryzQty * checkenFryzPrice +
    hamburgerQty * hamburgerPrice +
    bebsiQty * bebsiPrice +
    juiceQty * juicePrice +
    waterQty * waterPrice +
    breadQty * breadPrice +
    sauceQty * saucePrice +
    chipsQty * chipsPrice;

  const addOrder = () => {
    setTotalShawrma((prev) => prev + shawrmaQty);
    setTotalShawrmaMeel((prev) => prev + shawrmaMeel);
    setTotalGenger((prev) => prev + gengerQty);
    setTotalGengerMeel((prev) => prev + gengerMeel);
    setTotalCheckenFryz((prev) => prev + checkenFryzQty);
    setTotalHamburger((prev) => prev + hamburgerQty);
    setTotalKrspy((prev) => prev + krspyQty);
    setTotalBebsi((prev) => prev + bebsiQty);
    setTotalJuice((prev) => prev + juiceQty);
    setTotalWater((prev) => prev + waterQty);

    setTotalBread((prev) => prev + breadQty);
    setTotalSauce((prev) => prev + sauceQty);
    setTotalChips((prev) => prev + chipsQty);

    setShawrmaQty(0);
    setShawrmaMeel(0);
    setKrspyQty(0);
    setGengerQty(0);
    setGengerMeel(0);
    setCheckenFryzQty(0);
    setHamburgerQty(0);
    setBebsiQty(0);
    setJuiceQty(0);
    setWaterQty(0);
    setBreadQty(0);
    setSauceQty(0);
    setChipsQty(0);
  };

  const resetDailySales = () => {
    if (window.confirm("هل أنت متأكد؟")) {
      setTotalShawrma(0);
      setTotalShawrmaMeel(0);
      setTotalGenger(0);
      setTotalGengerMeel(0);
      setTotalCheckenFryz(0);
      setTotalHamburger(0);
      setTotalBebsi(0);
      setTotalJuice(0);
      setTotalWater(0);
      setTotalBread(0);
      setTotalSauce(0);
      setTotalChips(0);
      setTotalKrspy(0);
    }
  };

  const grandTotal =
    totalShawrma * shawrmaPrice +
    totalShawrmaMeel * shawrmaMeelPrice +
    totalGenger * gengerPrice +
    totalGengerMeel * gengerMeelPrice +
    totalCheckenFryz * checkenFryzPrice +
    totalKrspy * krspyPrice +
    totalHamburger * hamburgerPrice +
    totalBebsi * bebsiPrice +
    totalJuice * juicePrice +
    totalWater * waterPrice +
    totalBread * breadPrice +
    totalSauce * saucePrice +
    totalChips * chipsPrice;

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ textAlign: "center", color: "#2196F3" }}>
        🍔 تطبيق الشاورما
      </h1>

      <Section title="قائمة السندوتشات">
        <Field label="شاورما" value={shawrmaQty} setValue={setShawrmaQty} />

        <Field label="زنجر" value={gengerQty} setValue={setGengerQty} />
        <Field label="كرسبي" value={krspyQty} setValue={setKrspyQty} />

        <Field label="همبرجر" value={hamburgerQty} setValue={setHamburgerQty} />
      </Section>

      <Section title="قائمة الوجبات">
        <Field
          label="وجبة شاورما"
          value={shawrmaMeel}
          setValue={setShawrmaMeel}
        />
        <Field label="وجبة زنجر" value={gengerMeel} setValue={setGengerMeel} />
        <Field
          label="شيكن فرايز"
          value={checkenFryzQty}
          setValue={setCheckenFryzQty}
        />
      </Section>
      <Section title="قائمة المشروبات">
        <Field label="ببسي" value={bebsiQty} setValue={setBebsiQty} />
        <Field label="عصير" value={juiceQty} setValue={setJuiceQty} />
        <Field label="ماء" value={waterQty} setValue={setWaterQty} />
      </Section>

      <Section title="قائمة الإضافات">
        <Field label="حبة خبز" value={breadQty} setValue={setBreadQty} />
        <Field label="صوص" value={sauceQty} setValue={setSauceQty} />
        <Field label="نفر شبس" value={chipsQty} setValue={setChipsQty} />
      </Section>

      <div
        style={{
          background: "#f0f8ff",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
        }}
      >
        <div style={{ fontSize: "18px", marginBottom: "10px" }}>
          الطلب الحالي: {currentTotal.toLocaleString()}
          ريال
        </div>

        <button
          onClick={addOrder}
          style={{
            background: "#4CAF50",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
            marginRight: "10px",
          }}
        >
          ➕ أضف الطلب
        </button>

        <button
          onClick={resetDailySales}
          style={{
            background: "#f44336",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "5px",
          }}
        >
          🔄 تصفير
        </button>
      </div>

      <div
        style={{ background: "#e8f5e8", padding: "20px", borderRadius: "10px" }}
      >
        <h3>📊 إجمالي اليوم:</h3>
        <div style={{ fontSize: "20px", lineHeight: "2" }}>
          شاورما: {totalShawrma} <br />
          وجبة شاورما: {totalShawrmaMeel} <br />
          زنجر: {totalGenger} <br />
          وجبة زنجر: {totalGengerMeel} <br />
          شيكن فرايز: {totalCheckenFryz} <br />
          كرسبي: {totalKrspy} <br />
          همبرجر:{totalHamburger} <br />
          ببسي: {totalBebsi} <br />
          عصير: {totalJuice} <br />
          ماء: {totalWater} <br />
          حبة خبز: {totalBread} <br />
          صوص: {totalSauce} <br />
          نفر شبس: {totalChips} <br />
        </div>
        <div
          style={{
            fontSize: "24px",
            fontWeight: "bold",
            textAlign: "center",
            color: "#2E7D32",
            marginTop: "15px",
          }}
        >
          💰 {grandTotal.toLocaleString()} ريال
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div
      style={{
        background: "#fff7e6",
        padding: "15px",
        borderRadius: "10px",
        marginBottom: "15px",
      }}
    >
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, value, setValue }) {
  return (
    <div>
      {label}:{" "}
      <input
        type="number"
        min="0"
        value={value}
        onChange={(e) => setValue(Number(e.target.value) || 0)}
        style={{ width: "70px" }}
      />
    </div>
  );
}

export default Truk;
