import { fetchData } from './apiService.js'

async function main() {
  const data = await fetchData()
  console.log(data)
}

main()
