// Format tanggal bahasa Indonesia, dipakai di beranda, arsip, dan halaman tulisan.
// timeZone UTC supaya tanggal di frontmatter tidak bergeser di zona waktu lain.
export const tanggalId = (d: Date) =>
	d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
