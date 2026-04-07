import React, { useState } from "react";
import jsPDF from "jspdf";

export default function Home() {
  const [cabinets, setCabinets] = useState([]);
  const [form, setForm] = useState({
    width: "", height: "", depth: "", shelves: 0, drawers: 0, doors: 2
  });

  const [sheetPrice, setSheetPrice] = useState(900);
  const [labour, setLabour] = useState(1500);
  const [profit, setProfit] = useState(30);

  const SHEET_W = 2750;
  const SHEET_H = 1830;
  const KERF = 3;

  const addCabinet = () => {
    setCabinets([...cabinets, form]);
    setForm({ width:"", height:"", depth:"", shelves:0, drawers:0, doors:2 });
  };

  const generateParts = () => {
    let parts = [];
    cabinets.forEach(c => {
      let w=+c.width, h=+c.height, d=+c.depth;

      const add=(name,w,h,q)=>{for(let i=0;i<q;i++)parts.push({name,w,h})};

      add("Side",h,d,2);
      add("Top/Bottom",w-36,d,2);
      add("Back",w-36,h-36,1);

      if(c.shelves>0) add("Shelf",w-36,d-20,c.shelves);

      for(let i=0;i<c.drawers;i++){
        add("Drawer Side",d-50,150,2);
        add("Drawer Front/Back",w-86,150,2);
        add("Drawer Bottom",w-60,d-60,1);
      }

      let gap=2;
      let dw=(w-(c.doors+1)*gap)/c.doors;
      let dh=h-2*gap;
      add("Door",dw,dh,c.doors);
    });
    return parts;
  };

  const parts=generateParts();
  const boards=Math.ceil(parts.length/10); // simple estimate

  const materialCost=boards*sheetPrice;
  const total=(materialCost+labour)*(1+profit/100);

  const exportPDF=()=>{
    const doc=new jsPDF();
    doc.text("Kitchen Quote",10,10);
    doc.text("Boards: "+boards,10,20);
    doc.text("Material: R"+materialCost,10,30);
    doc.text("Total: R"+Math.round(total),10,40);
    doc.save("quote.pdf");
  };

  return (
    <div style={{padding:20}}>
      <h1>Kitchen App</h1>

      <input placeholder="Width" value={form.width} onChange={e=>setForm({...form,width:e.target.value})}/><br/>
      <input placeholder="Height" value={form.height} onChange={e=>setForm({...form,height:e.target.value})}/><br/>
      <input placeholder="Depth" value={form.depth} onChange={e=>setForm({...form,depth:e.target.value})}/><br/>
      <input placeholder="Shelves" value={form.shelves} onChange={e=>setForm({...form,shelves:e.target.value})}/><br/>
      <input placeholder="Drawers" value={form.drawers} onChange={e=>setForm({...form,drawers:e.target.value})}/><br/>

      <button onClick={addCabinet}>Add Cabinet</button>

      <h2>Pricing</h2>
      <input value={sheetPrice} onChange={e=>setSheetPrice(+e.target.value)}/><br/>
      <input value={labour} onChange={e=>setLabour(+e.target.value)}/><br/>
      <input value={profit} onChange={e=>setProfit(+e.target.value)}/><br/>

      <div>Boards: {boards}</div>
      <div>Total: R{Math.round(total)}</div>

      <button onClick={exportPDF}>Export PDF</button>
    </div>
  );
}
