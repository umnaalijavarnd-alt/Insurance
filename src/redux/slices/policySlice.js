import { createSlice } from "@reduxjs/toolkit"

const mockPolicies = [
  {
    id: 1,
    name: "Basic Health Coverage",
    category: "Health",
    type: "Individual",
    price: 49.99,
    coverage: "$100,000",
    deductible: "$500",
    description: "Essential health coverage with basic hospitalization benefits",
    benefits: ["Doctor visits", "Hospitalization", "Emergency care"],
    image: "/health-insurance.jpg",
  },
  {
    id: 2,
    name: "Premium Health Plus",
    category: "Health",
    type: "Family",
    price: 199.99,
    coverage: "$500,000",
    deductible: "$250",
    description: "Comprehensive health coverage for families with preventive care",
    benefits: ["All basic benefits", "Preventive care", "Dental", "Vision"],
    image: "/family-health-insurance.jpg",
  },
  {
    id: 3,
    name: "Auto Basic",
    category: "Auto",
    type: "Liability",
    price: 79.99,
    coverage: "$250,000",
    deductible: "$1,000",
    description: "Basic liability coverage for your vehicle",
    benefits: ["Liability coverage", "24/7 roadside assistance"],
    image: "/car-insurance.jpg",
  },
  {
    id: 4,
    name: "Auto Comprehensive",
    category: "Auto",
    type: "Full Coverage",
    price: 149.99,
    coverage: "$500,000",
    deductible: "$500",
    description: "Full coverage including collision and comprehensive",
    benefits: ["Liability", "Collision", "Comprehensive", "Rental reimbursement"],
    image: "/comprehensive-auto-insurance.jpg",
  },
  {
    id: 5,
    name: "Homeowners Essential",
    category: "Home",
    type: "Standard",
    price: 89.99,
    coverage: "$300,000",
    deductible: "$1,500",
    description: "Essential home protection with dwelling coverage",
    benefits: ["Dwelling coverage", "Personal property", "Liability"],
    image: "/home-insurance.jpg",
  },
  {
    id: 6,
    name: "Homeowners Deluxe",
    category: "Home",
    type: "Premium",
    price: 159.99,
    coverage: "$500,000",
    deductible: "$750",
    description: "Premium home protection with additional riders",
    benefits: ["Enhanced dwelling", "Personal property", "Liability", "Additional living expenses"],
    image: "/premium-home-insurance.jpg",
  },
  {
    id: 7,
    name: "Life Basic Term",
    category: "Life",
    type: "Term 20",
    price: 29.99,
    coverage: "$250,000",
    deductible: "N/A",
    description: "20-year term life insurance at an affordable rate",
    benefits: ["Death benefit", "Level premiums", "Renewable"],
    image: "/life-insurance.jpg",
  },
]

const initialState = {
  policies: mockPolicies,
  filteredPolicies: mockPolicies,
  selectedPolicies: [],
  userPolicies: [],
  loading: false,
  error: null,
  filters: {
    category: "All",
    searchTerm: "",
    priceRange: [0, 300],
  },
}

const policySlice = createSlice({
  name: "policy",
  initialState,
  reducers: {
    setPolicies: (state, action) => {
      state.policies = action.payload
      state.filteredPolicies = action.payload
    },
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
      state.filteredPolicies = applyFilters(state.policies, state.filters)
    },
    addToComparison: (state, action) => {
      if (!state.selectedPolicies.find((p) => p.id === action.payload.id)) {
        state.selectedPolicies.push(action.payload)
      }
    },
    removeFromComparison: (state, action) => {
      state.selectedPolicies = state.selectedPolicies.filter((p) => p.id !== action.payload)
    },
    clearComparison: (state) => {
      state.selectedPolicies = []
    },
    addUserPolicy: (state, action) => {
      state.userPolicies.push(action.payload)
    },
    setUserPolicies: (state, action) => {
      state.userPolicies = action.payload
    },
  },
})

const applyFilters = (policies, filters) => {
  return policies.filter((policy) => {
    const categoryMatch = filters.category === "All" || policy.category === filters.category
    const searchMatch =
      filters.searchTerm === "" ||
      policy.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      policy.description.toLowerCase().includes(filters.searchTerm.toLowerCase())
    const priceMatch =
      Number.parseFloat(policy.price) >= filters.priceRange[0] &&
      Number.parseFloat(policy.price) <= filters.priceRange[1]
    return categoryMatch && searchMatch && priceMatch
  })
}

export const {
  setPolicies,
  setFilter,
  addToComparison,
  removeFromComparison,
  clearComparison,
  addUserPolicy,
  setUserPolicies,
} = policySlice.actions
export default policySlice.reducer
