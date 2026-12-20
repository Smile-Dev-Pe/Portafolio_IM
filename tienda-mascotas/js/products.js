// Edita este archivo para cambiar la tienda.
// Los precios y costos van en CENTAVOS (1250 = 12.50) para evitar errores de redondeo.
const STORE = {
  locale: 'es-US',
  currency: 'USD',
  shipping: 450,      // costo de envío a domicilio
  freeFrom: 5000      // envío gratis desde este subtotal
};

const ANIMALS = { perro: 'Perros', gato: 'Gatos', ave: 'Aves', pez: 'Peces', roedor: 'Roedores y conejos' };
const TYPES = { alimento: 'Alimento', juguete: 'Juguetes', descanso: 'Casa y descanso', accesorio: 'Accesorios', higiene: 'Higiene' };

// Color de cada mascota. pet: color principal · soft: fondo suave de sus productos · on: color del texto sobre pet
const PETS = {
  perro:  { label: 'Perro',  pet: '#FF7A1A', soft: '#FFE0C7', on: '#1B1A3A' },
  gato:   { label: 'Gato',   pet: '#6C4BFF', soft: '#E6E0FF', on: '#FFFFFF' },
  ave:    { label: 'Ave',    pet: '#19C3AE', soft: '#CDF3EE', on: '#1B1A3A' },
  pez:    { label: 'Pez',    pet: '#34A8FF', soft: '#D2EAFF', on: '#1B1A3A' },
  roedor: { label: 'Roedor', pet: '#FF6FAE', soft: '#FFDCEB', on: '#1B1A3A' }
};

// Kit de inicio de cada mascota (ids de PRODUCTS). Los agotados se avisan y no se agregan.
const KITS = {
  perro:  ['croqueta-perro', 'cama-redonda', 'plato', 'collar', 'pelota'],
  gato:   ['lata-atun', 'arena', 'rascador', 'raton', 'cepillo'],
  ave:    ['jaula', 'semillas', 'comedero-ave'],
  pez:    ['pecera', 'acondicionador', 'escamas'],
  roedor: ['jaula-roedor', 'rueda', 'semillas-roedor', 'heno']
};
const KIT_TITLE = { perro: 'tu primer perro', gato: 'tu primer gato', ave: 'tu primera ave', pez: 'tu primer pez', roedor: 'tu primer roedor' };

// art: dibujo definido en js/art.js · c: color principal del dibujo
const PRODUCTS = [
  { id: 'croqueta-perro', name: 'Croquetas de pollo, 3 kg', animal: 'perro', type: 'alimento', price: 1890, stock: 12, art: 'bag', c: '#cf3420', text: 'Alimento seco para perro adulto.', info: ['Bolsa de 3 kg con cierre', 'Para perros adultos de todas las razas'] },
  { id: 'cama-redonda', name: 'Cama redonda acolchada', animal: 'perro', type: 'descanso', price: 3450, stock: 6, art: 'bed', c: '#3d7fb8', text: 'Borde alto para apoyar la cabeza.', info: ['70 cm de diámetro', 'Funda lavable a máquina'] },
  { id: 'rascador', name: 'Rascador con plataforma', animal: 'gato', type: 'juguete', price: 2990, stock: 5, art: 'post', c: '#545e88', text: 'Poste de sisal con base estable.', info: ['60 cm de alto', 'Incluye pelota colgante'] },
  { id: 'pelota', name: 'Pelota de caucho', animal: 'perro', type: 'juguete', price: 650, stock: 30, art: 'ball', c: '#cf3420', text: 'Rebota y flota en el agua.', info: ['7 cm de diámetro', 'Para perros medianos'] },
  { id: 'lata-atun', name: 'Paté de atún, 6 latas', animal: 'gato', type: 'alimento', price: 990, stock: 20, art: 'can', c: '#3d7fb8', text: 'Alimento húmedo para gato adulto.', info: ['6 latas de 85 g', 'Textura suave'] },
  { id: 'pecera', name: 'Pecera de vidrio, 20 L', animal: 'pez', type: 'descanso', price: 4200, stock: 4, art: 'tank', c: '#e88a2d', text: 'Vidrio transparente con tapa.', info: ['Capacidad de 20 litros', 'No incluye filtro ni peces'] },
  { id: 'collar', name: 'Collar ajustable', animal: 'perro', type: 'accesorio', price: 890, stock: 18, art: 'collar', c: '#cf3420', text: 'Nailon con hebilla y placa.', info: ['Ajustable de 30 a 45 cm', 'La placa se puede grabar'] },
  { id: 'jaula', name: 'Jaula para aves pequeñas', animal: 'ave', type: 'descanso', price: 4890, stock: 3, art: 'cage', c: '#545e88', text: 'Con percha y bandeja extraíble.', info: ['45 × 35 × 60 cm', 'Bandeja fácil de limpiar'] },
  { id: 'raton', name: 'Ratón de tela con hierba gatera', animal: 'gato', type: 'juguete', price: 420, stock: 25, art: 'mouse', c: '#7d87ad', text: 'Ligero, para perseguir y atrapar.', info: ['9 cm sin contar la cola', 'Relleno con hierba gatera'] },
  { id: 'semillas', name: 'Mezcla de semillas, 1 kg', animal: 'ave', type: 'alimento', price: 560, stock: 22, art: 'bag', c: '#3d7fb8', text: 'Mezcla para periquitos y canarios.', info: ['Bolsa de 1 kg', 'Mijo, alpiste y avena'] },
  { id: 'plato', name: 'Plato antideslizante', animal: 'perro', type: 'accesorio', price: 780, stock: 15, art: 'bowl', c: '#e88a2d', text: 'Acero inoxidable con base de goma.', info: ['Capacidad de 900 ml', 'Apto para lavavajillas'] },
  { id: 'arena', name: 'Arena aglomerante, 8 kg', animal: 'gato', type: 'higiene', price: 1150, stock: 14, art: 'bag', c: '#545e88', text: 'Forma grumos fáciles de retirar.', info: ['Bolsa de 8 kg', 'Sin perfume'] },
  { id: 'rueda', name: 'Rueda de ejercicio', animal: 'roedor', type: 'juguete', price: 1390, stock: 8, art: 'wheel', c: '#cf3420', text: 'Superficie cerrada, sin rejillas.', info: ['21 cm de diámetro', 'Para hámsteres enanos'] },
  { id: 'cepillo', name: 'Cepillo quitapelo', animal: 'gato', type: 'higiene', price: 940, stock: 16, art: 'brush', c: '#3d7fb8', text: 'Retira el pelo suelto sin tirones.', info: ['Mango de goma', 'Para pelo corto y largo'] },
  { id: 'escamas', name: 'Escamas para peces, 100 g', animal: 'pez', type: 'alimento', price: 480, stock: 24, art: 'can', c: '#e88a2d', text: 'Para peces tropicales de agua dulce.', info: ['Bote de 100 g', 'Se ofrece en porciones pequeñas'] },
  { id: 'heno', name: 'Heno de fleo, 1 kg', animal: 'roedor', type: 'alimento', price: 720, stock: 0, art: 'bag', c: '#b98a1d', text: 'Para conejos, cuyes y chinchillas.', info: ['Bolsa de 1 kg', 'Rico en fibra'] },
  { id: 'jaula-roedor', name: 'Jaula para hámster', animal: 'roedor', type: 'descanso', price: 3590, stock: 5, art: 'cage', c: '#3d7fb8', text: 'Con bebedero y bandeja extraíble.', info: ['40 × 28 × 24 cm', 'Barrotes con 8 mm de separación'] },
  { id: 'semillas-roedor', name: 'Mezcla para hámster, 500 g', animal: 'roedor', type: 'alimento', price: 520, stock: 18, art: 'bag', c: '#e88a2d', text: 'Semillas, cereales y verduras secas.', info: ['Bolsa de 500 g', 'Para hámsteres'] },
  { id: 'comedero-ave', name: 'Comedero doble para aves', animal: 'ave', type: 'accesorio', price: 650, stock: 14, art: 'bowl', c: '#19a894', text: 'Uno para semillas y otro para agua.', info: ['Se cuelga de los barrotes', 'Plástico fácil de lavar'] },
  { id: 'acondicionador', name: 'Acondicionador de agua, 250 ml', animal: 'pez', type: 'higiene', price: 590, stock: 10, art: 'can', c: '#34a8ff', text: 'Prepara el agua del grifo para la pecera.', info: ['Frasco de 250 ml', 'Alcanza para unos 1,000 litros'] }
];
