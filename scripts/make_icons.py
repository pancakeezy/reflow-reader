import zlib, struct, sys
# Simple book icon: dark red square, cream open-book shape. Stdlib only.
def png(path, n):
    bg, page, line = (138, 59, 46), (245, 236, 214), (200, 180, 140)
    rows = []
    for y in range(n):
        row = bytearray([0])
        for x in range(n):
            u, v = x / n, y / n
            c = bg
            if 0.2 <= u <= 0.8 and 0.25 <= v <= 0.75:
                c = page
                if abs(u - 0.5) < 0.008: c = line
                elif v in (v,) and any(abs(v - t) < 0.006 for t in (0.38, 0.46, 0.54, 0.62)) and (0.26 < u < 0.46 or 0.54 < u < 0.74): c = line
            row += bytes(c)
        rows.append(bytes(row))
    raw = b''.join(rows)
    def ch(t, d): return struct.pack('>I', len(d)) + t + d + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)
    open(path, 'wb').write(b'\x89PNG\r\n\x1a\n' + ch(b'IHDR', struct.pack('>IIBBBBB', n, n, 8, 2, 0, 0, 0)) + ch(b'IDAT', zlib.compress(raw, 9)) + ch(b'IEND', b''))
png(sys.argv[1] + '/icon-180.png', 180)
png(sys.argv[1] + '/icon-512.png', 512)
