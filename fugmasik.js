import { sakkozok } from "./adat";
import { megjelenit } from "./fug";
 export function megjelenit2(sakkozok,artelem){
    kod=`
    <article>
        <table border="1">
        <thead>
            <tr>
                <th>${sakkozok.nev}</th>
                <th>${sakkozok.nemzetiseg}</th>
                <th>${sakkozok.gyozelmek_szama}</th>
            </tr>
        </thead>
            <tbody id="id">

            </tbody>
        </table>
    </article>
    `
    artelem.innerhtml=kod;
 }
 export function tobbmegjelenit2(lista){
    articleelement=document.querySelector(".id")
    artelem="";
    lista.forEach(sakkozo => {
        megjelenit(sakkozo,articleelement)
    });
 }