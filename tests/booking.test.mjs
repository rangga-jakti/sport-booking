import { test } from 'node:test'
import assert from 'node:assert/strict'
import { HOURS, isSlotBooked, getEndTime, getTotalPrice, formatPrice } from '../lib/booking.js'

test('bookable hours run from 06:00 to 22:00 in order', () => {
  assert.equal(HOURS[0], '06:00')
  assert.equal(HOURS[HOURS.length - 1], '22:00')
  assert.deepEqual([...HOURS].sort(), HOURS)
})

test('isSlotBooked covers the booked range, end time excluded', () => {
  const slots = [{ start_time: '10:00:00', end_time: '12:00:00' }]
  assert.equal(isSlotBooked(slots, '09:00'), false)
  assert.equal(isSlotBooked(slots, '10:00'), true)
  assert.equal(isSlotBooked(slots, '11:00'), true)
  assert.equal(isSlotBooked(slots, '12:00'), false)
  assert.equal(isSlotBooked([], '10:00'), false)
})

test('getEndTime adds the duration and handles an empty start', () => {
  assert.equal(getEndTime('10:00', 2), '12:00')
  assert.equal(getEndTime('21:00', 1), '22:00')
  assert.equal(getEndTime('', 2), '')
})

test('getTotalPrice multiplies the hourly price by duration', () => {
  assert.equal(getTotalPrice({ price_per_hour: 50000 }, 3), 150000)
  assert.equal(getTotalPrice(null, 3), 0)
  assert.match(formatPrice(150000), /150\.000/)
})
