// EXERCICIS DE FUNCIONS 2

//19.1.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al quadrat.

//def elevar_al_quadrat(nombre):
//    return nombre ** 2
//nombre = float(input("Introdueix un nombre: "))
//resultat = elevar_al_quadrat(nombre)
//print("El nombre elevat al quadrat és:", resultat)

//19.2.- Crea una funció que rebi un nombre i retorni aquest nombre elevat al cub. 

//def elevar_al_cub(nombre):
//    return nombre ** 3
//nombre = float(input("Introdueix un nombre: "))
//resultat = elevar_al_cub(nombre)
//print("El nombre elevat al cub és:", resultat)

//19.3.- Crea una funció que rebi dos nombres i retorni el primer nombre elevat al segon.  

//def elevar(nombre, exponent):
//    return nombre ** exponent
//nombre = float(input("Introdueix un nombre: "))
//exponent = float(input("Introdueix l'exponent: "))
//resultat = elevar(nombre, exponent)
//print(f"El nombre {nombre} elevat a {exponent} és:", resultat)

//19.4.- Crea una funció que donat un valor en milles retorni la seva equivalència en metros.  
//1 milla = 1852 metros.

//def milles_a_metros(milles):
//    return milles * 1852
//milles = float(input("Introdueix un valor en milles: "))
//resultat = milles_a_metros(milles)
//print(f"{milles} milles equivalen a {resultat} metros.")

//19.5.- Crea una funció que, donat un nombre del 0 al 10 retorni una cadena de caràcters amb el nom del nombre donat.

//def nombre_a_cadena(nombre):
//    nombres = ["zero", "un", "dos", "tres", "quatre", "cinc", "sis", "set", "vuit", "nou", "deu"]
//    if 0 <= nombre <= 10:
//        return nombres[nombre]
//    else:
//        return "Nombre no vàlid"
//nombre = int(input("Introdueix un nombre del 0 al 10: "))
//resultat = nombre_a_cadena(nombre)
//print(f"El nombre {nombre} en cadena és: {resultat}")

//19.6.- Crea una funció que, rebut un nombre de segons retorni una cadena de caràcters on es digui quantes hores minuts i segons són.  

//def convertir_segons(segons):
//    hores = segons // 3600
//    minuts = (segons % 3600) // 60
//    segons_restants = segons % 60
//    return f"{hores} hores, {minuts} minuts i {segons_restants} segons"
//segons = int(input("Introdueix un nombre de segons: "))
//resultat = convertir_segons(segons)
//print(resultat)

//19.7.- Crea una funció que, donades les hores treballades en una setmana i el salari brut per hora, calculi el seu salari. Si les hores treballades són més de 40, aquestes hores sobreres, es pagaran un 50% més cares que una hora normal. 

//def calcular_salari(horestraballades, salari_per_hora):
//    if horestraballades <= 40:
//        salari = horestraballades * salari_per_hora
//    else:
//        hores_sobreres = horestraballades - 40
//        salari = (40 * salari_per_hora) + (hores_sobreres * salari_per_hora * 1.5)
//    return salari

//horestraballades = float(input("Introdueix les hores treballades en una setmana: "))
//salari_per_hora = float(input("Introdueix el salari brut per hora: "))
//resultat = calcular_salari(horestraballades, salari_per_hora)
//print(f"El salari total és: {resultat:.2f} euros")

//19.8.- Fer una funció que, donat un any, retorni si és de traspàs o no. Un any és de traspàs si és divisible per 4 i no per 100, però sí si és divisible per 400. El valor retornat per la funció haurà de ser un valor booleà. 
//Anys de traspàs 
//1904, 1908, 1912, 1916, 1920, 1924, 1928, 1932, 1936, 1940, 1944, 1948, 1952, 1956,1960, 1964, 1968, 1972, 1976, 1980, 1984, 1988, 1992, 1996, 2000 
//1900 no és de traspàs perquè és divisible per 100 però no per 400. 

//def any_traspas(any):
//    if (any % 4 == 0 and any % 100 != 0) or (any % 400 == 0):
//        return True
//    else:
//        return False
//any = int(input("Introdueix un any: "))
//if any_traspas(any):
//    print("L'any és de traspàs")
//else:
//    print("L'any no és de traspàs")

//19.9.- La funció Math.random() de JavaScript retorna un valor dins del rang [0,1) (0 inclòs, 1 no inclòs). La funció Math.floor(valor) ens retorna valor eliminant els decimals. Fent servir aquestes funcions, crear una funció que donats dos valors min i max ens calculi un nombre aleatori entre min i max, ambdòs inclosos. 

//def nombre_aleatori(min, max):
//    import random
//    return random.randint(min, max)
//min = int(input("Introdueix el valor mínim: "))
//max = int(input("Introdueix el valor màxim: "))
//resultat = nombre_aleatori(min, max)
//print(f"El nombre aleatori entre {min} i {max} és: {resultat}")

//19.10.- Crea una funció en la que donat un text, indiqui si és o no un palíndrom. 
//Exemples de palíndroms: - "amad a la dama" - "anna" - "azuza" - "3003" - "1001001"

//def es_palindrom(text):
//    text = text.replace(" ", "").lower()  # Eliminar espais i convertir a minúscules
//    return text == text[::-1]  # Comprovar si és igual al seu revers

//text = input("Introdueix un text: ")

//if es_palindrom(text):
//    print("El text és un palíndrom")
//else:
//    print("El text no és un palíndrom")

//19.11.- Crea una funció que rebi una cadena de caràcters i retorni aquesta cadena codificada segons les següents regles: 
//● Es posaran les paraules en l’ordre invers  
//● Els caràcters que conformen les paraules també s’han d’invertir. 
//● Les vocals que apareguin s’han de canviar pel seu número equivalent (a=1, e=2, i=3, 
//o=4 i u=5) 
//Per exemple, donada la frase “The cat is in the roof.”  
//Es retornarà això: .f44r 2ht n3 s3 t1c 2hT

//def codificar_cadena(cadena):
//    # Invertir l'ordre de les paraules i els caràcters
//    paraules = cadena.split()[::-1]
//    paraules_invertides = [''.join(reversed(paraula)) for paraula in paraules]   
//    # Substituir vocals per números
//    substitucio = {'a': '1', 'e': '2', 'i': '3', 'o': '4', 'u': '5',
//                   'A': '1', 'E': '2', 'I': '3', 'O': '4', 'U': '5'}
//    paraules_codificades = []
//    for paraula in paraules_invertides:
//        paraula_codificada = ''.join(substitucio.get(c, c) for c in paraula)
//        paraules_codificades.append(paraula_codificada)
//    return ' '.join(paraules_codificades)

//cadena = input("Introdueix una cadena de caràcters: ")
//resultat = codificar_cadena(cadena)
//print("Cadena codificada:", resultat)

//19.12.- Crea una funció que rep els tres paràmetres següents: 2 nombres i un dels següents valors "+", "-", "*", "/", "%", "pot" i retorni el resultat de l'operació realitzada. Fes servir la instrucció switch.

//def calcular_operacio(num1, num2, operacio):
//    if operacio == "+":
//        return num1 + num2
//    elif operacio == "-":
//        return num1 - num2
//    elif operacio == "*":
//        return num1 * num2
//    elif operacio == "/":
//        return num1 / num2 if num2 != 0 else "Error: Divisió per zero"
//    elif operacio == "%":
//        return num1 % num2 if num2 != 0 else "Error: Divisió per zero"
//    elif operacio == "pot":
//        return num1 ** num2
//    else:
//        return "Operació no vàlida"

//num1 = float(input("Introdueix el primer nombre: "))
//num2 = float(input("Introdueix el segon nombre: "))
//operacio = input("Introdueix l'operació (+, -, *, /, %, pot): ")
//resultat = calcular_operacio(num1, num2, operacio)
//print("El resultat de l'operació és:", resultat)

//19.13.- Crea una funció que rebi un nombre i retorni cert si aquest nombre és primer o fals en cas contrari. Per saber si un nombre és primer cal mirar si és divisible per algun dels nombres més petits que ell (menys l’u). Per exemple. Per saber si 11 és primer, miro si el residu de dividir 11 entre 2, 3, 4, 5, 6, 7, 8, 9 o 10 és 0. Si és 0 en algun cas, no és primer. (Nota: En realitat només cal provar si és divisible els n/2 nombres més petits que ell).

//def es_primer(nombre):
//    if nombre <= 1:
//        return False
//    for i in range(2, int(nombre ** 0.5) + 1):
//        if nombre % i == 0:
//            return False
//    return True

//nombre = int(input("Introdueix un nombre: "))
//if es_primer(nombre):
//    print("El nombre és primer")
//else:
//    print("El nombre no és primer")

//19.14.- Crea una funció que donat un nombre N, retorni en una taula tots els nombres primers des d'1 fins a N. Fes servir la funció que has creat a l’exercici 19.13 per saber si el número és primer. 

//def nombres_prims_fins_a_N(N):
//    prims = []
//    for nombre in range(2, N + 1):
//        if es_primer(nombre):
//            prims.append(nombre)
//    return prims

//N = int(input("Introdueix un nombre N: "))
//resultat = nombres_prims_fins_a_N(N)
//print(f"Nombres primers des d'1 fins a {N}:", resultat)

//19.15.- Crea una funció que, donada una taula amb nombres, retorni quants primers hi ha dins la taula (fes servir la funció de l’exercici 19.13 per decidir si un número és o no primer)

//def comptar_prims(taula):
//    comptador = 0
//    for nombre in taula:
//        if es_primer(nombre):
//            comptador += 1
//    return comptador
//taula = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11]
//resultat = comptar_prims(taula)
//print("Nombre de nombres primers a la taula:", resultat)

//19.16.- Crea una funció que, donada una cadena de caràcters tipus "abcdefghijklmn." acabada sempre en punt, retorni quantes a hi ha a la cadena (podem decidir que la cadena s’acaba quan arribem al punt o fer servir la propietat .length)

//def comptar_a(cadena):
//    comptador = 0
//    for caracter in cadena:
//        if caracter == 'a':
//            comptador += 1
//        elif caracter == '.':
//            break
//    return comptador

//cadena = input("Introdueix una cadena de caràcters acabada en punt: ")
//resultat = comptar_a(cadena)
//print("Nombre de 'a' a la cadena:", resultat)

//19.17.- Crea una funció que, donada una cadena de caràcters amb una frase on les paraules estan separades només per un espai en blanc i acaba en un punt, comptar quantes paraules té la frase (en la pràctica és comptar el nombre d’espais en blanc més 1. Comprova-ho).

//def comptar_paraules(frase):
//    comptador = 0
//    for caracter in frase:
//        if caracter == " ":
//            comptador += 1
//    return comptador + 1  # Afegim 1 per la darrera paraula

//frase = input("Introdueix una frase acabada en punt: ")
//resultat = comptar_paraules(frase)
//print("Nombre de paraules a la frase:", resultat)

//19.18.- Donada una cadena de caràcters on les paraules estan separades només per un espai en blanc i acabada en un punt, comptar quantes paraules de la frase tenen la ce trencada (ç).

//def comptar_paraules_ce_trencada(frase):
//    comptador = 0
//    paraula = ""

//    for caracter in frase:
//        if caracter == " " or caracter == ".":
//            if "ç" in paraula:
//                comptador += 1
//            paraula = ""
//        else:
//            paraula += caracter
//    return comptador

//frase = input("Introdueix una frase acabada en punt: ")
//resultat = comptar_paraules_ce_trencada(frase)
//print("Nombre de paraules amb 'ç':", resultat)

//19.19.- Donada una taula amb números entre 0 i 99, retorni una altra taula de 100 posicions, on hi hagi guardat a cada posició el número de vegades que apareix un determinat número. Exemple (amb números entre 0 i 9): Ens donen la taula [2,3,4,5,3,2,3,4,5,6,8,6,5,2,3,4,5,6,0] Ens hauria de tornar la taula[1,0,3,4,3,4,3,0,1,0,0] 

//def comptar_ocurrencies(taula):
//    comptador = [0] * 100  # Inicialitzem una llista amb 100 zeros
//    for nombre in taula:
//        if 0 <= nombre < 100:
//            comptador[nombre] += 1
//    return comptador
//taula = [2, 3, 4, 5, 3, 2, 3, 4, 5, 6, 8, 6, 5, 2, 3, 4, 5, 6, 0]
//resultat = comptar_ocurrencies(taula)
//print("Taula d'ocurrències:", resultat)

//19.20.- Donada una cadena de caràcters on les paraules estan separades només per un espai en blanc i acaba en un punt, comptar quantes paraules de 5 lletres hi ha.

//def comptar_paraules_cinc_lletres(frase):
//    comptador = 0
//    lletres = 0
//    for caracter in frase:
//        if caracter == " " or caracter == ".":
//            if lletres == 5:
//                comptador += 1
//            lletres = 0
//        else:
//            lletres += 1
//    return comptador

//frase = input("Introdueix una frase acabada en punt: ")
//resultat = comptar_paraules_cinc_lletres(frase)
//print("Nombre de paraules de 5 lletres:", resultat)

//19.21.- Donada una cadena de caràcters on les paraules estan separades per espais en blanc (un o més) i acabada en punt i un número N retorni quantes paraules hi ha amb N caràcters.

//def comptar_paraules_N_lletres(frase, N):
//    comptador = 0
//    lletres = 0
//    for caracter in frase:
//        if caracter == " " or caracter == ".":
//            if lletres == N:
//                comptador += 1
//            lletres = 0
//        else:
//            lletres += 1
//    return comptador

//frase = input("Introdueix una frase acabada en punt: ")
//N = int(input("Introdueix el nombre de lletres: "))
//resultat = comptar_paraules_N_lletres(frase, N)
//print(f"Nombre de paraules de {N} lletres:", resultat)

//19.22.- Donada una cadena de caràcters on les paraules estan separades per espais en blanc (un o més), comes, punts i comes i dos punts i acabada en punt, retorni el nombre de paraules que hi ha. 

//def comptar_paraules(frase):
//    comptador = 0
//    lletres = 0
//    for caracter in frase:
//        if caracter in [" ", ",", ";", ":", "."]:
//            if lletres > 0:
//                comptador += 1
//            lletres = 0
//        else:
//            lletres += 1
//    return comptador

//frase = input("Introdueix una frase acabada en punt: ")
//resultat = comptar_paraules(frase)
//print("Nombre de paraules a la frase:", resultat)

//Paràmetres

//20.1.- Crea una funció suma que pugui rebre 1, 2, 3, 4, ... nombres. I que sempre torni la suma dels mateixos.

//def suma(*args):
//    return sum(args)

//resultat = suma(1, 2, 3, 4, 5)
//print("La suma és:", resultat)

//20.2.- Crea una funció que calculi un nombre aleatori entre 0 i un valor donat. Fer-ho de tal manera que si no s’especifica el paràmetre prengui 100 per defecte.

//def nombre_aleatori(max=100):
//    import random
//    return random.randint(0, max)
//resultat = nombre_aleatori()
//print("Nombre aleatori entre 0 i 100:", resultat)
//resultat = nombre_aleatori(50)
//print("Nombre aleatori entre 0 i 50:", resultat)

//20.3.- Crea una funció que rebi una taula com a paràmetre i la modifiqui per tal que tots els valors emmagatzemats a ella es multipliquin per 10. Aquesta funció no ha de retornar res.

//def multiplicar_per_10(taula):
//    for i in range(len(taula)):
//        taula[i] *= 10
//taula = [1, 2, 3, 4, 5]
//multiplicar_per_10(taula)
//print("Taula modificada:", taula)

//20.4.- Crea una funció que rebi un objecte, del tipus que sigui i retorni una còpia d’aquest objecte (per fer-ho caldrà copiar tots els noms dels atributs de l’objecte).

//def copiar_objecte(obj):
//    from copy import deepcopy
//    return deepcopy(obj)
//class Exemple:
//    def __init__(self, atribut1, atribut2):
//        self.atribut1 = atribut1
//        self.atribut2 = atribut2
//obj1 = Exemple(10, "Hola")
//obj2 = copiar_objecte(obj1)
//print("Objecte original:", obj1.atribut1, obj1.atribut2)
//print("Còpia de l'objecte:", obj2.atribut1, obj2.atribut2)

