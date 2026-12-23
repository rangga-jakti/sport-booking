export const HOURS = ['06:00', '07:00', '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00', '21:00', '22:00']

export function isSlotBooked(bookedSlots, hour) {
  return bookedSlots.some((slot) => {
    const start = slot.start_time.slice(0, 5)
    const end = slot.end_time.slice(0, 5)
    return hour >= start && hour < end
  })
}

export function getEndTime(startTime, duration) {
  if (!startTime) return ''
  const [h, m] = startTime.split(':').map(Number)
  const end = h + duration
  return end.toString().padStart(2, '0') + ':' + m.toString().padStart(2, '0')
}

export function getTotalPrice(court, duration) {
  if (!court) return 0
  return court.price_per_hour * duration
}

export function formatPrice(price) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(price)
}
