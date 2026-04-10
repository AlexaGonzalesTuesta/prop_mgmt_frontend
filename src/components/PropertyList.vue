<template>
  <div>
    <div class="page-header">
      <h1>Your Properties</h1>
      <p>Manage your rental portfolio at a glance</p>
    </div>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Loading properties...</p>
    </div>

    <div v-else-if="error" class="alert alert-error">{{ error }}</div>

    <div v-else-if="properties.length === 0" class="empty-state">
      <p>No properties yet. Add your first property to get started.</p>
      <router-link to="/properties/new" class="btn btn-primary" style="margin-top: 16px;">
        + Add Property
      </router-link>
    </div>

    <div v-else class="property-grid">
      <router-link
        v-for="prop in properties"
        :key="prop.property_id"
        :to="`/properties/${prop.property_id}`"
        class="card property-card"
      >
        <div class="property-card-header">
          <span class="badge badge-green">{{ prop.property_type || 'Property' }}</span>
        </div>
        <h3 class="property-name">{{ prop.name }}</h3>
        <p class="property-address">{{ prop.address }}, {{ prop.city }}, {{ prop.state }} {{ prop.postal_code }}</p>
        <div class="property-details">
          <div class="detail-item" v-if="prop.bed_count">
            <span class="detail-label">Beds</span>
            <span class="detail-value">{{ prop.bed_count }}</span>
          </div>
          <div class="detail-item" v-if="prop.bath_count">
            <span class="detail-label">Baths</span>
            <span class="detail-value">{{ prop.bath_count }}</span>
          </div>
          <div class="detail-item" v-if="prop.square_footage">
            <span class="detail-label">Sq Ft</span>
            <span class="detail-value">{{ prop.square_footage.toLocaleString() }}</span>
          </div>
        </div>
        <div class="property-footer">
          <div>
            <span class="rent-label">Monthly Rent</span>
            <span class="rent-amount">${{ prop.monthly_rent.toLocaleString('en-US', { minimumFractionDigits: 2 }) }}</span>
          </div>
          <div v-if="prop.tenant_name" class="tenant-info">
            <span class="tenant-label">Tenant</span>
            <span class="tenant-name">{{ prop.tenant_name }}</span>
          </div>
          <div v-else class="tenant-info vacant">
            <span class="tenant-label">Status</span>
            <span class="tenant-name">Vacant</span>
          </div>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script>
import { fetchProperties } from '../api.js'

export default {
  data() {
    return {
      properties: [],
      loading: true,
      error: null
    }
  },
  async mounted() {
    try {
      this.properties = await fetchProperties()
    } catch (e) {
      this.error = 'Unable to load properties. Please try again later.'
    } finally {
      this.loading = false
    }
  }
}
</script>

<style scoped>
.property-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.property-card {
  padding: 24px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
}

.property-card:hover {
  transform: translateY(-3px);
  border-color: var(--green-300);
}

.property-card-header {
  margin-bottom: 12px;
}

.property-name {
  font-family: var(--font-display);
  font-size: 20px;
  color: var(--green-800);
  margin-bottom: 4px;
}

.property-address {
  font-size: 14px;
  color: var(--neutral-600);
  margin-bottom: 16px;
}

.property-details {
  display: flex;
  gap: 20px;
  margin-bottom: 18px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--neutral-200);
}

.detail-item {
  display: flex;
  flex-direction: column;
}

.detail-label {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--neutral-500);
  font-weight: 600;
}

.detail-value {
  font-size: 16px;
  font-weight: 600;
  color: var(--neutral-800);
}

.property-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: auto;
}

.rent-label {
  display: block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--neutral-500);
  font-weight: 600;
}

.rent-amount {
  font-size: 22px;
  font-weight: 700;
  color: var(--green-600);
}

.tenant-info {
  text-align: right;
}

.tenant-label {
  display: block;
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--neutral-500);
  font-weight: 600;
}

.tenant-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--neutral-700);
}

.tenant-info.vacant .tenant-name {
  color: var(--amber-500);
}
</style>
