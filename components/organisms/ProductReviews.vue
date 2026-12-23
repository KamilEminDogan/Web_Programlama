<script setup lang="ts">
// Değerlendirmeler bölümü. Puan özeti ürün verisinden; yorum listesi ve yorum yazma
// Firestore (reviews koleksiyonu) bağlanınca bu bileşene eklenecek.
defineProps<{ rating: number; count: number }>()
</script>

<template>
  <section id="degerlendirmeler" class="reviews">
    <div class="reviews__summary">
      <span class="reviews__score">{{ rating.toFixed(1) }}</span>
      <div>
        <AtomRating :value="rating" :size="20" />
        <p class="reviews__count">{{ count }} değerlendirme</p>
      </div>
    </div>
    <MoleculeEmptyState
      icon="info"
      title="Yorumlar yakında"
      text="Ürün yorumları ve değerlendirme yazma, kullanıcı girişi ile birlikte gelecek."
    />
  </section>
</template>

<style scoped>
.reviews {
  padding-top: var(--space-2);
}
.reviews__summary {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}
.reviews__score {
  font-size: 40px;
  font-weight: var(--fw-light);
}
.reviews__count {
  margin: var(--space-1) 0 0;
  font-size: var(--fs-sm);
  color: var(--color-text-muted);
}
</style>
