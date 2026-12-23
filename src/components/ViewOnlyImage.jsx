// Gambar yang tidak menerima klik, sehingga menu "Simpan gambar" dan seret ke
// desktop tidak tersedia. Ini mempersulit, bukan mencegah sepenuhnya: tangkapan
// layar tetap bisa dilakukan.
export default function ViewOnlyImage({ className, ...props }) {
  return (
    <img
      {...props}
      draggable={false}
      className={`pointer-events-none select-none [-webkit-touch-callout:none] ${className}`}
    />
  );
}
