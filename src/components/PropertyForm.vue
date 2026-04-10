<template>
  <div>
    <router-link to="/" class="back-link">&larr; Back to Properties</router-link>

    <div class="page-header">
      <h1>{{ isEdit ? 'Edit Property' : 'Add New Property' }}</h1>
      <p>{{ isEdit ? 'Update the details for this property' : 'Enter the details for your new rental property' }}</p>
    </div>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Loading...</p>
    </div>

    <div v-else>
      <div v-if="message" :class="['alert', message.type === 'success' ? 'alert-success' : 'alert-error']">
        {{ message.text }}
      </div>

      <div class="card form-card">
        <h3 class="form-section-title">Basic Information</h3>
        <div class="form-group">
          <label>Property Name</label>
          <input type="text" v-model="form.name" placeholder="e.g., Elm Street Duplex" />
        </div>
        <div class="form-group">
          <label>Address</label>
          <input type="text" v-model="form.address" placeholder="e.g., 123 Main St" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>City</label>
            <input type="text" v-model="form.city" placeholder="e.g., West Lafayette" />
          </div>
          <div class="form-group">
            <label>State</label>
            <input type="text" v-model="form.state" placeholder="e.g., IN" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Postal Code</label>
            <input type="text" v-model="form.postal_code" placeholder="e.g., 47906" />
          </div>
          <div class="form-group">
            <label>Property Type</label>
            <select v-model="form.property_type">
              <option value="" disabled>Select type</option>
              <option>Condo</option>
              <option>Single-Family Home</option>
              <option>Townhome</option>
              <option>Other</option>
            </select>
          </div>
        </div>

        <h3 class="form-section-title" style="margin-top: 28px;">Property Details</h3>
        <div class="form-row">
          <div class="form-group">
            <label>Monthly Rent ($)</label>
            <input type="number" v-model.number="form.monthly_rent" step="0.01" min="0.01" placeholder="0.00" />
          </div>
          <div class="form-group">
            <label>Tenant Name (optional)</label>
            <input type="text" v-model="form.tenant_name" placeholder="Leave blank if vacant" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Bedrooms</label>
            <input type="number" v-model.number="form.bed_count" min="0" placeholder="e.g., 3" />
          </div>
          <div class="form-group">
            <label>Bathrooms</label>
            <input type="number" v-model.number="form.bath_count" step="0.5" min="0" placeholder="e.g., 1.5" />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Square Footage</label>
            <input type="number" v-model.number="form.square_footage" min="0" placeholder="e.g., 1200" />
          </div>
          <div class="form-group">
            <label>Condition</label>
            <select v-model="form.condition">
              <option value="">Select condition</option>
              <option>Excellent</option>
              <option>Good</option>
              <option>Fair</option>
              <option>Poor</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Notes (optional)</label>
          <textarea v-model="form.notes" rows="3" placeholder="Any additional notes about this property"></textarea>
        </div>

        <div class="form-actions">
          <button @click="handleSubmit" class="btn btn-primary" :disabled="submitting">
            {{ submitting ? 'Saving...' : (isEdit ? 'Update Property' : 'Add Property') }}
          </button>
          <router-link to="/" class="btn btn-secondary">Cancel</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { fetchProperty, createProperty, updateProperty } from '../api.js'

export default {
  data() {
    return {
      form: {
        name: '',
        address: '',
        city: '',
        state: '',
        postal_code: '',
        property_type: '',
        tenant_name: '',
        monthly_rent: null,
        bed_count: null,
        bath_count: null,
        square_footage: null,
        condition: '',
        notes: ''
      },
      loading: false,
      submitting: false,
      message: null
    }
  },
  computed: {
    isEdit() {
      return this.$route.name === 'property-edit'
    }
  },
  async mounted() {
    if (this.isEdit) {
      this.loading = true
      try {
        const prop = await fetchProperty(this.$route.params.id)
        this.form = {
          name: prop.name || '',
          address: prop.address || '',
          city: prop.city || '',
          state: prop.state || '',
          postal_code: prop.postal_code || '',
          property_type: prop.property_type || '',
          tenant_name: prop.tenant_name || '',
          monthly_rent: prop.monthly_rent,
          bed_count: prop.bed_count,
          bath_count: prop.bath_count,
          square_footage: prop.square_footage,
          condition: prop.condition || '',
          notes: prop.notes || ''
        }
      } catch (e) {
        this.message = { type: 'error', text: 'Failed to load property details.' }
      } finally {
        this.loading = false
      }
    }
  },
  methods: {
    async handleSubmit() {
      if (!this.form.name || !this.form.address || !this.form.city || !this.form.state || !this.form.postal_code || !this.form.property_type || !this.form.monthly_rent) {
        this.message = { type: 'error', text: 'Please fill in all required fields (name, address, city, state, postal code, property type, and monthly rent).' }
        return
      }

      this.submitting = true
      this.message = null

      try {
        const data = { ...this.form }
        data.tenant_name = data.tenant_name || null
        data.bed_count = data.bed_count || null
        data.bath_count = data.bath_count || null
        data.square_footage = data.square_footage || null
        data.condition = data.condition || null
        data.notes = data.notes || null

        if (this.isEdit) {
          // For update, only send fields that have values
          const updateData = {}
          for (const [key, value] of Object.entries(data)) {
            if (value !== null && value !== '') {
              updateData[key] = value
            }
          }
          await updateProperty(this.$route.params.id, updateData)
          this.message = { type: 'success', text: 'Property updated successfully.' }
          setTimeout(() => {
            this.$router.push(`/properties/${this.$route.params.id}`)
          }, 1500)
        } else {
          await createProperty(data)
          this.message = { type: 'success', text: 'Property added successfully.' }
          setTimeout(() => {
            this.$router.push('/')
          }, 1500)
        }
      } catch (e) {
        this.message = { type: 'error', text: 'Failed to save property. ' + e.message }
      } finally {
        this.submitting = false
      }
    }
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

.form-card {
  padding: 32px;
  max-width: 700px;
}

.form-section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--green-700);
  margin-bottom: 18px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--neutral-200);
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--neutral-200);
}
</style>
