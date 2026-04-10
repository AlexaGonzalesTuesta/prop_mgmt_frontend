<template>
  <div>
    <router-link to="/" class="back-link">&larr; Back to Properties</router-link>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Loading property...</p>
    </div>

    <div v-else-if="error" class="alert alert-error">{{ error }}</div>

    <div v-else-if="property">
      <!-- Property Header -->
      <div class="property-header card">
        <div class="property-header-top">
          <div>
            <span class="badge badge-green">{{ property.property_type || 'Property' }}</span>
            <h1 class="property-title">{{ property.name }}</h1>
            <p class="property-addr">{{ property.address }}, {{ property.city }}, {{ property.state }} {{ property.postal_code }}</p>
          </div>
          <div class="header-actions">
            <router-link :to="`/properties/${property.property_id}/edit`" class="btn btn-secondary btn-sm">Edit</router-link>
            <button @click="handleDelete" class="btn btn-danger btn-sm">Delete</button>
          </div>
        </div>
        <div class="property-stats">
          <div class="stat" v-if="property.bed_count">
            <span class="stat-value">{{ property.bed_count }}</span>
            <span class="stat-label">Bedrooms</span>
          </div>
          <div class="stat" v-if="property.bath_count">
            <span class="stat-value">{{ property.bath_count }}</span>
            <span class="stat-label">Bathrooms</span>
          </div>
          <div class="stat" v-if="property.square_footage">
            <span class="stat-value">{{ property.square_footage.toLocaleString() }}</span>
            <span class="stat-label">Sq Ft</span>
          </div>
          <div class="stat">
            <span class="stat-value rent">${{ property.monthly_rent.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</span>
            <span class="stat-label">Monthly Rent</span>
          </div>
          <div class="stat" v-if="property.tenant_name">
            <span class="stat-value tenant">{{ property.tenant_name }}</span>
            <span class="stat-label">Tenant</span>
          </div>
          <div class="stat" v-if="property.condition">
            <span class="stat-value">{{ property.condition }}</span>
            <span class="stat-label">Condition</span>
          </div>
        </div>
        <div v-if="property.notes" class="property-notes">
          <strong>Notes:</strong> {{ property.notes }}
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button
          :class="['tab', activeTab === 'income' ? 'tab-active' : '']"
          @click="activeTab = 'income'"
        >Income ({{ incomeRecords.length }})</button>
        <button
          :class="['tab', activeTab === 'expenses' ? 'tab-active' : '']"
          @click="activeTab = 'expenses'"
        >Expenses ({{ expenseRecords.length }})</button>
      </div>

      <!-- Income Tab -->
      <div v-if="activeTab === 'income'" class="tab-content">
        <div class="section-header">
          <h2>Income Records</h2>
          <button @click="showIncomeForm = !showIncomeForm" class="btn btn-primary btn-sm">
            {{ showIncomeForm ? 'Cancel' : '+ Record Payment' }}
          </button>
        </div>

        <div v-if="incomeMessage" :class="['alert', incomeMessage.type === 'success' ? 'alert-success' : 'alert-error']">
          {{ incomeMessage.text }}
        </div>

        <!-- Income Form -->
        <div v-if="showIncomeForm" class="card form-card">
          <h3 class="form-title">Record a Payment</h3>
          <div class="form-row">
            <div class="form-group">
              <label>Amount ($)</label>
              <input type="number" v-model.number="incomeForm.amount" step="0.01" min="0.01" placeholder="0.00" />
            </div>
            <div class="form-group">
              <label>Date</label>
              <input type="date" v-model="incomeForm.date" />
            </div>
          </div>
          <div class="form-group">
            <label>Description (optional)</label>
            <input type="text" v-model="incomeForm.description" placeholder="e.g., April rent payment" />
          </div>
          <button @click="submitIncome" class="btn btn-primary" :disabled="submittingIncome">
            {{ submittingIncome ? 'Saving...' : 'Save Payment' }}
          </button>
        </div>

        <!-- Income List -->
        <div v-if="incomeRecords.length === 0" class="empty-state">
          <p>No income records yet for this property.</p>
        </div>
        <div v-else class="records-table card">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="record in incomeRecords" :key="record.income_id">
                <td>{{ formatDate(record.date) }}</td>
                <td>{{ record.description || '--' }}</td>
                <td class="text-right amount-positive">${{ record.amount.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2"><strong>Total Income</strong></td>
                <td class="text-right amount-positive"><strong>${{ totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</strong></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <!-- Expenses Tab -->
      <div v-if="activeTab === 'expenses'" class="tab-content">
        <div class="section-header">
          <h2>Expense Records</h2>
          <button @click="showExpenseForm = !showExpenseForm" class="btn btn-primary btn-sm">
            {{ showExpenseForm ? 'Cancel' : '+ Record Expense' }}
          </button>
        </div>

        <div v-if="expenseMessage" :class="['alert', expenseMessage.type === 'success' ? 'alert-success' : 'alert-error']">
          {{ expenseMessage.text }}
        </div>

        <!-- Expense Form -->
        <div v-if="showExpenseForm" class="card form-card">
          <h3 class="form-title">Record an Expense</h3>
          <div class="form-row">
            <div class="form-group">
              <label>Amount ($)</label>
              <input type="number" v-model.number="expenseForm.amount" step="0.01" min="0.01" placeholder="0.00" />
            </div>
            <div class="form-group">
              <label>Date</label>
              <input type="date" v-model="expenseForm.date" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Category</label>
              <select v-model="expenseForm.category">
                <option value="" disabled>Select a category</option>
                <option>Repair</option>
                <option>Insurance</option>
                <option>Taxes</option>
                <option>Cleaning and Maintenance</option>
                <option>Utilities</option>
                <option>Legal and Professional</option>
                <option>Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Vendor (optional)</label>
              <input type="text" v-model="expenseForm.vendor" placeholder="e.g., ABC Plumbing" />
            </div>
          </div>
          <div class="form-group">
            <label>Description (optional)</label>
            <input type="text" v-model="expenseForm.description" placeholder="e.g., Fixed kitchen sink" />
          </div>
          <button @click="submitExpense" class="btn btn-primary" :disabled="submittingExpense">
            {{ submittingExpense ? 'Saving...' : 'Save Expense' }}
          </button>
        </div>

        <!-- Expense List -->
        <div v-if="expenseRecords.length === 0" class="empty-state">
          <p>No expense records yet for this property.</p>
        </div>
        <div v-else class="records-table card">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Vendor</th>
                <th>Description</th>
                <th class="text-right">Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="record in expenseRecords" :key="record.expense_id">
                <td>{{ formatDate(record.date) }}</td>
                <td><span class="badge badge-green">{{ record.category }}</span></td>
                <td>{{ record.vendor || '--' }}</td>
                <td>{{ record.description || '--' }}</td>
                <td class="text-right amount-negative">${{ record.amount.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</td>
                <td>
                  <button @click="handleDeleteExpense(record.expense_id)" class="btn btn-danger btn-sm">Delete</button>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colspan="4"><strong>Total Expenses</strong></td>
                <td class="text-right amount-negative"><strong>${{ totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</strong></td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { fetchProperty, deleteProperty, fetchIncome, createIncome, fetchExpenses, createExpense, deleteExpense } from '../api.js'

export default {
  data() {
    return {
      property: null,
      loading: true,
      error: null,
      activeTab: 'income',
      incomeRecords: [],
      expenseRecords: [],
      showIncomeForm: false,
      showExpenseForm: false,
      submittingIncome: false,
      submittingExpense: false,
      incomeMessage: null,
      expenseMessage: null,
      incomeForm: { amount: null, date: '', description: '' },
      expenseForm: { amount: null, date: '', category: '', vendor: '', description: '' }
    }
  },
  computed: {
    totalIncome() {
      return this.incomeRecords.reduce((sum, r) => sum + r.amount, 0)
    },
    totalExpenses() {
      return this.expenseRecords.reduce((sum, r) => sum + r.amount, 0)
    }
  },
  methods: {
    formatDate(d) {
      if (!d) return '--'
      const date = new Date(d + 'T00:00:00')
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    async loadData() {
      const id = this.$route.params.id
      try {
        this.property = await fetchProperty(id)
        this.incomeRecords = await fetchIncome(id)
        this.expenseRecords = await fetchExpenses(id)
      } catch (e) {
        this.error = 'Unable to load property details.'
      } finally {
        this.loading = false
      }
    },
    async handleDelete() {
      if (!confirm('Are you sure you want to delete this property and all its records? This cannot be undone.')) return
      try {
        await deleteProperty(this.property.property_id)
        this.$router.push('/')
      } catch (e) {
        this.error = 'Failed to delete property.'
      }
    },
    async submitIncome() {
      if (!this.incomeForm.amount || !this.incomeForm.date) {
        this.incomeMessage = { type: 'error', text: 'Amount and date are required.' }
        return
      }
      this.submittingIncome = true
      this.incomeMessage = null
      try {
        const data = {
          amount: this.incomeForm.amount,
          date: this.incomeForm.date,
          description: this.incomeForm.description || null
        }
        await createIncome(this.property.property_id, data)
        this.incomeRecords = await fetchIncome(this.property.property_id)
        this.incomeForm = { amount: null, date: '', description: '' }
        this.showIncomeForm = false
        this.incomeMessage = { type: 'success', text: 'Payment recorded successfully.' }
        setTimeout(() => this.incomeMessage = null, 4000)
      } catch (e) {
        this.incomeMessage = { type: 'error', text: 'Failed to record payment. ' + e.message }
      } finally {
        this.submittingIncome = false
      }
    },
    async submitExpense() {
      if (!this.expenseForm.amount || !this.expenseForm.date || !this.expenseForm.category) {
        this.expenseMessage = { type: 'error', text: 'Amount, date, and category are required.' }
        return
      }
      this.submittingExpense = true
      this.expenseMessage = null
      try {
        const data = {
          amount: this.expenseForm.amount,
          date: this.expenseForm.date,
          category: this.expenseForm.category,
          vendor: this.expenseForm.vendor || null,
          description: this.expenseForm.description || null
        }
        await createExpense(this.property.property_id, data)
        this.expenseRecords = await fetchExpenses(this.property.property_id)
        this.expenseForm = { amount: null, date: '', category: '', vendor: '', description: '' }
        this.showExpenseForm = false
        this.expenseMessage = { type: 'success', text: 'Expense recorded successfully.' }
        setTimeout(() => this.expenseMessage = null, 4000)
      } catch (e) {
        this.expenseMessage = { type: 'error', text: 'Failed to record expense. ' + e.message }
      } finally {
        this.submittingExpense = false
      }
    },
    async handleDeleteExpense(expenseId) {
      if (!confirm('Are you sure you want to delete this expense record?')) return
      try {
        await deleteExpense(expenseId)
        this.expenseRecords = await fetchExpenses(this.property.property_id)
        this.expenseMessage = { type: 'success', text: 'Expense deleted.' }
        setTimeout(() => this.expenseMessage = null, 4000)
      } catch (e) {
        this.expenseMessage = { type: 'error', text: 'Failed to delete expense.' }
      }
    }
  },
  mounted() {
    this.loadData()
  }
}
</script>

<style scoped>
.back-link {
  display: inline-block;
  color: var(--green-600);
  font-weight: 500;
  font-size: 14px;
  margin-bottom: 20px;
  transition: color 0.2s;
}

.back-link:hover {
  color: var(--green-800);
}

.property-header {
  padding: 28px;
  margin-bottom: 24px;
}

.property-header-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.property-title {
  font-family: var(--font-display);
  font-size: 28px;
  color: var(--green-800);
  margin-top: 8px;
}

.property-addr {
  color: var(--neutral-600);
  font-size: 15px;
  margin-top: 4px;
}

.header-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}

.property-stats {
  display: flex;
  gap: 32px;
  flex-wrap: wrap;
  padding-top: 20px;
  border-top: 1px solid var(--neutral-200);
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 18px;
  font-weight: 700;
  color: var(--neutral-800);
}

.stat-value.rent {
  color: var(--green-600);
}

.stat-value.tenant {
  color: var(--neutral-700);
  font-weight: 500;
}

.stat-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--neutral-500);
  font-weight: 600;
  margin-top: 2px;
}

.property-notes {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid var(--neutral-200);
  font-size: 14px;
  color: var(--neutral-600);
}

/* Tabs */
.tabs {
  display: flex;
  gap: 4px;
  margin-bottom: 24px;
  border-bottom: 2px solid var(--neutral-200);
}

.tab {
  padding: 12px 24px;
  border: none;
  background: none;
  font-family: var(--font-body);
  font-size: 15px;
  font-weight: 600;
  color: var(--neutral-500);
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: color 0.2s, border-color 0.2s;
}

.tab:hover {
  color: var(--neutral-700);
}

.tab-active {
  color: var(--green-600);
  border-bottom-color: var(--green-500);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 18px;
}

.section-header h2 {
  font-family: var(--font-display);
  font-size: 22px;
  color: var(--green-800);
}

.form-card {
  padding: 24px;
  margin-bottom: 24px;
  border: 1.5px solid var(--green-200);
  background: var(--green-50);
}

.form-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--green-700);
  margin-bottom: 18px;
}

/* Table */
.records-table {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th {
  text-align: left;
  padding: 12px 16px;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--neutral-500);
  font-weight: 600;
  border-bottom: 2px solid var(--neutral-200);
  background: var(--neutral-50);
}

td {
  padding: 12px 16px;
  font-size: 14px;
  border-bottom: 1px solid var(--neutral-100);
  color: var(--neutral-700);
}

tfoot td {
  border-top: 2px solid var(--neutral-200);
  border-bottom: none;
  background: var(--neutral-50);
}

.text-right {
  text-align: right;
}

.amount-positive {
  color: var(--green-600);
  font-weight: 600;
}

.amount-negative {
  color: var(--red-500);
  font-weight: 600;
}
</style>
