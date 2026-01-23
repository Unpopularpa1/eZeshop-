export default function ShowCart({ cart = [], onIncrease, onDecrease }) {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <aside className="flex flex-col gap-4">
      <h3 className="font-bold text-xl mb-2 text-center">Cart ({totalItems})</h3>

      <ul>
        {cart.map(item => (
          <div key={item.id} className="flex justify-between items-center py-2">
            
            <div>
              <img src={item.image} alt={item.title} className="h-20 w-20" />
              <span className="font-medium">{item.title}</span> × {item.quantity} = 
              <span className="font-semibold ml-1">${item.price * item.quantity}</span>              
            </div>

            <div className="flex gap-2">
              <button onClick={() => onDecrease(item.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 hover:scale-110 transition"
              >
                -
              </button>
              <button onClick={() => onIncrease(item.id)}
                      className="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600 hover:scale-110 transition"
              >
                +
              </button>              
            </div>

          </div>
        ))}
      </ul>
      <p className="font-bold text-lg mt-4">Total: ${totalPrice}</p>
    </aside>
  );
}
