import { useState } from 'react'

function TodoList() {
  const [items, setItems] = useState([])
  const [inputValue, setInputValue] = useState('')

  // Function to handle adding items
  const handleAddItem = () => {
    if (inputValue.trim() !== '') {
      const newItem = {
        id: Date.now(),
        text: inputValue
      }
      setItems([...items, newItem])
      setInputValue('')
    }
  }

  // Function to handle removing items
  const handleRemoveItem = (id) => {
    setItems(items.filter(item => item.id !== id))
  }

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddItem()
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4">
      <div className="bg-white rounded-lg shadow-xl p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          📝 Todo List
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a new task..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleAddItem}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 font-semibold"
          >
            Add
          </button>
        </div>

        {/* List Section */}
        <div className="space-y-2">
          {items.length === 0 ? (
            <p className="text-center text-gray-400 py-8">
              No tasks yet. Add one to get started!
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                <span className="text-gray-700">{item.text}</span>
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors duration-200 text-sm font-semibold"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Item Count */}
        {items.length > 0 && (
          <div className="mt-4 text-center text-gray-600">
            Total tasks: {items.length}
          </div>
        )}
      </div>
    </div>
  )
}

export default TodoList
