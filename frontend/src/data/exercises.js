export const EXERCISES = [
  {
    id: 'fizzbuzz',
    title: 'FizzBuzz',
    difficulty: 'Fácil',
    language: 'python',
    languageVersion: '3.10.0',
    tags: ['bucles', 'condicionales', 'operador módulo'],
    summary: 'Imprime los números del 1 al 100 sustituyendo los múltiplos de 3 por "Fizz", los de 5 por "Buzz" y los de ambos por "FizzBuzz".',
    description: `## Descripción

Escribe un programa que imprima los números del **1 al 100**, uno por línea, siguiendo estas reglas:

- Si el número es múltiplo de **3**, imprime Fizz en lugar del número.
- Si el número es múltiplo de **5**, imprime Buzz en lugar del número.
- Si el número es múltiplo de **3 y de 5**, imprime FizzBuzz.
- En cualquier otro caso, imprime el número.

## Ejemplo de salida esperada

\`\`\`
1
2
Fizz
4
Buzz
Fizz
7
8
Fizz
Buzz
11
Fizz
13
14
FizzBuzz
...
\`\`\`

## Pistas

- Recuerda que el operador módulo % devuelve el resto de una división.
- Comprueba primero la condición de FizzBuzz antes que las individuales.`,
    starterCode: `# FizzBuzz: imprime los números del 1 al 100
# con Fizz, Buzz y FizzBuzz en los múltiplos correspondientes

for i in range(1, 101):
    # Tu código aquí
    pass
`,
  },
  {
    id: 'fibonacci',
    title: 'Sucesión de Fibonacci',
    difficulty: 'Fácil',
    language: 'python',
    languageVersion: '3.10.0',
    tags: ['bucles', 'secuencias', 'variables'],
    summary: 'Lee un número N por teclado e imprime los primeros N términos de la sucesión de Fibonacci.',
    description: `## Descripción

La **sucesión de Fibonacci** es una serie de números donde cada término es la suma de los dos anteriores. Los dos primeros términos son **0** y **1**.

\`\`\`
0, 1, 1, 2, 3, 5, 8, 13, 21, 34, ...
\`\`\`

Escribe un programa que:

1. Lea un número entero **N** desde la entrada estándar.
2. Imprima los primeros **N** términos de la sucesión, uno por línea.

## Ejemplo

**Entrada:**
\`\`\`
7
\`\`\`

**Salida:**
\`\`\`
0
1
1
2
3
5
8
\`\`\`

## Restricciones

- N será siempre un entero positivo (N ≥ 1).

## Pistas

- Necesitas recordar los dos últimos términos calculados para obtener el siguiente.
- Puedes usar dos variables que vayas actualizando en cada iteración.`,
    starterCode: `# Sucesión de Fibonacci
# Lee N y muestra los primeros N términos

n = int(input())

# Tu código aquí
`,
  },
  {
    id: 'palindromo',
    title: 'Detector de Palíndromos',
    difficulty: 'Fácil',
    language: 'python',
    languageVersion: '3.10.0',
    tags: ['cadenas', 'funciones', 'lógica'],
    summary: 'Escribe una función que determine si una palabra o frase es un palíndromo, ignorando espacios y mayúsculas.',
    description: `## Descripción

Un **palíndromo** es una palabra o frase que se lee igual de izquierda a derecha que de derecha a izquierda.

Escribe una función es_palindromo(texto) que:

- Reciba una cadena de texto.
- Ignore **espacios** y diferencias entre **mayúsculas y minúsculas**.
- Devuelva True si es un palíndromo, False en caso contrario.

Después, lee una línea de la entrada estándar y muestra el resultado.

## Ejemplos

| Entrada | Salida |
|---|---|
| anilina | True |
| A man a plan a canal Panama | True |
| hola | False |
| reconocer | True |

## Pistas

- El método str.replace() puede ayudarte a eliminar espacios.
- El método str.lower() convierte a minúsculas.
- Puedes comparar la cadena con su inversa usando [::-1].`,
    starterCode: `# Detector de palíndromos

def es_palindromo(texto):
    # Limpia el texto y comprueba si es palíndromo
    pass


texto = input()
print(es_palindromo(texto))
`,
  },
  {
    id: 'numero-perfecto',
    title: 'Número Perfecto',
    difficulty: 'Medio',
    language: 'python',
    languageVersion: '3.10.0',
    tags: ['matemáticas', 'divisores', 'bucles'],
    summary: 'Determina si un número es perfecto: su suma de divisores propios es igual al número.',
    description: `## Descripción

Un **número perfecto** es un entero positivo que es igual a la suma de sus **divisores propios** (todos sus divisores excepto él mismo).

Por ejemplo, **28** es perfecto porque sus divisores propios son 1, 2, 4, 7, 14, y:

\`\`\`
1 + 2 + 4 + 7 + 14 = 28
\`\`\`

Escribe un programa que:

1. Lea un número entero **N** desde la entrada estándar.
2. Imprima Perfecto si N es un número perfecto, o No perfecto si no lo es.

## Ejemplos

| Entrada | Salida |
|---|---|
| 6 | Perfecto |
| 28 | Perfecto |
| 12 | No perfecto |
| 496 | Perfecto |

## Pistas

- Un divisor propio de N es cualquier número entre 1 y N-1 que divida a N exactamente.
- Puedes optimizar comprobando solo hasta N // 2 (ningún divisor propio puede ser mayor que la mitad del número).
- Para saber si un número divide a otro usa el operador módulo %.`,
    starterCode: `# Número perfecto

def es_perfecto(n):
    # Calcula la suma de los divisores propios de n
    pass


n = int(input())
if es_perfecto(n):
    print("Perfecto")
else:
    print("No perfecto")
`,
  },
  {
    id: 'bubble-sort',
    title: 'Ordenación por Burbuja',
    difficulty: 'Medio',
    language: 'python',
    languageVersion: '3.10.0',
    tags: ['algoritmos', 'ordenación', 'listas'],
    summary: 'Implementa el algoritmo Bubble Sort para ordenar una lista de números de menor a mayor.',
    description: `## Descripción

El **algoritmo de ordenación por burbuja** (Bubble Sort) ordena una lista comparando pares de elementos adyacentes e intercambiándolos si están en el orden incorrecto. Este proceso se repite hasta que la lista queda ordenada.

Escribe una función bubble_sort(lista) que ordene una lista de enteros **de menor a mayor** sin usar las funciones sort() o sorted() de Python.

El programa debe:

1. Leer una línea con números enteros separados por espacios.
2. Ordenarlos usando tu implementación de Bubble Sort.
3. Imprimir la lista ordenada, separada por espacios.

## Ejemplo

**Entrada:**
\`\`\`
5 3 8 1 9 2 7 4 6
\`\`\`

**Salida:**
\`\`\`
1 2 3 4 5 6 7 8 9
\`\`\`

## Pistas

- El algoritmo necesita como máximo **N-1 pasadas** sobre la lista (donde N es su longitud).
- En cada pasada, el elemento más grande "burbujea" hasta su posición final.
- Puedes optimizar el algoritmo deteniéndolo si en una pasada no se realiza ningún intercambio.`,
    starterCode: `# Ordenación por burbuja

def bubble_sort(lista):
    # Implementa el algoritmo sin usar sort() ni sorted()
    pass


numeros = list(map(int, input().split()))
bubble_sort(numeros)
print(*numeros)
`,
  },
]

export function findExercise(id) {
  return EXERCISES.find((ex) => ex.id === id) || null
}
