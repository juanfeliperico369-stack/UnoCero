# Escenarios de ingreso neto en USD. TODOS los volúmenes son suposiciones mías.
import csv
S={# nombre: instalaciones móviles 1 año, 3 años, niveles/jugador, eCPM, %compra, copias PC 1a, 3a, costos 1a, 3a
'nadie se entera':(150,400,2,1.0,0.002,10,30,234,450),
'pesimista':(2000,5000,3,1.2,0.003,60,150,400,900),
'base':(20000,50000,5,2.0,0.006,500,1300,1200,2800),
'optimista':(150000,400000,7,3.5,0.010,5000,14000,4000,10000)}
rows=[['escenario','plazo','instalaciones','anuncios','compras','PC','costos','neto_antes_de_tus_horas']]
for n,(i1,i3,niv,e,c,p1,p3,k1,k3) in S.items():
    for plazo,i,p,k in (('1 año',i1,p1,k1),('3 años',i3,p3,k3)):
        ads=i*niv*0.8*e/1000
        iap=i*c*2.99*0.77*0.88*0.85          # precio por país, impuestos, comisión
        pc=p*2.99*0.72*0.90*0.90*0.70*0.91   # rebajas, IVA, reembolsos, Steam, retención EE.UU.
        rows.append([n,plazo,i,round(ads),round(iap),round(pc),k,round(ads+iap+pc-k)])
csv.writer(open('09-simulacion.csv','w',newline='')).writerows(rows)
for r in rows: print(r)
