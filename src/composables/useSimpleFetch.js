import { ref } from 'vue'

export function useApiFetch() {
  const loading = ref(false)
  const error = ref(null)
  const data = ref(null)

  async function apiFetch(url, options = {}) {
    loading.value = true
    error.value = null
    data.value = null

    try {
      const res = await fetch(url, options)

      if (!res.ok) {
        const errorText = await res.text()
        throw new Error(`Error ${res.status}: ${res.statusText}. ${errorText}`)
      }
      data.value = await res.json()
    
      console.log('✅ Datos procesados exitosamente:', data.value)
      return data.value

    } catch (e) {
      console.error('❌ Error en apiFetch:', {
        url,
        options,
        error: e.message,
        errorType: e.constructor.name,
      })

      // Diagnóstico específico para errores de red
      if (e.message.includes('NetworkError') || e.message.includes('fetch')) {
        console.error('🔍 Diagnóstico de error de red:', {
          'URL completa': new URL(url, window.location.origin).href,
          'Servidor actual': window.location.origin,
          'Endpoint solicitado': url,
          Recomendación: 'Verificar que el servidor backend esté corriendo',
        })
      }

      // Guardar el objeto Error para que `error.message` funcione en plantillas
      error.value = e
      throw e
    } finally {
      loading.value = false
    }
  }

  // Exponer `data` como alias de `result` para compatibilidad con componentes
  return { loading, error, data, apiFetch }
}

// Alias para compatibilidad
export function useSimpleFetch() {
  return useApiFetch()
}