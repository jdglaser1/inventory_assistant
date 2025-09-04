// This part of my code is all of the initial variables
let itemName = "AirPods"
let unitCost = 129
let currentStock = 35
let reorderLevel = 50
let targetStock = 100
let weeklyDemand = 25
let supplierLeadTimeWeeks = 2

//This part of my code is the calculated metrics
let weeksOfCover = (weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity)
let stockDeficit = Math.max (0, targetStock - currentStock)
let reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0
let estimatedReorderCost = (reorderQuantity * unitCost)
let reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks

// This is the consol log part of my code where my code displays in the consol
console.log("Item Name: " + itemName)
console.log("Weeks of cover: "+ weeksOfCover.toFixed(2))
console.log("Reorder now? " + reorderNow)
console.log("Recommended Reorder Quantity " + reorderQuantity)
console.log("Estimated reorder cost: $" + estimatedReorderCost.toFixed(2))