// Script to remove static data from React components
// This will help replace static data with API calls

const filesToUpdate = [
  'client/src/pages/dashboard/AdminDashboard.jsx',
  'client/src/pages/pos/POS.jsx',
  'client/src/components/manager/ManagerPOS.jsx',
  'client/src/components/cashier/CashierPOS.jsx',
  'client/src/components/cashier/EnhancedPOS.jsx'
]

const staticDataPatterns = [
  // Inventory data patterns
  /const \[inventoryData, setInventoryData\] = useState\(\[[\s\S]*?\]\)/g,
  
  // Product data patterns
  /const products = \[[\s\S]*?\]/g,
  
  // Mock data patterns
  /const mockData = \[[\s\S]*?\]/g,
  
  // Static array patterns
  /const \[.*Data.*\] = useState\(\[[\s\S]*?\]\)/g
]

console.log('Files to update:', filesToUpdate)
console.log('Static data patterns to remove:', staticDataPatterns.map(p => p.source))

// Instructions for manual cleanup:
console.log(`
MANUAL CLEANUP INSTRUCTIONS:

1. Replace static data arrays with empty arrays:
   const [inventoryData, setInventoryData] = useState([])
   const [products, setProducts] = useState([])

2. Add API service imports:
   import { inventoryService } from '../../services/inventoryService'
   import { productService } from '../../services/productService'

3. Add useEffect hooks to fetch data:
   useEffect(() => {
     const fetchData = async () => {
       try {
         const response = await inventoryService.getInventory()
         setInventoryData(response.data || [])
       } catch (error) {
         console.error('Error fetching data:', error)
       }
     }
     fetchData()
   }, [])

4. Add loading states:
   const [loading, setLoading] = useState(false)
   const [error, setError] = useState(null)

5. Replace static data references with API data
`)
