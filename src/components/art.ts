// Hình Kiến Nhỏ và hình minh hoạ của app (chép bằng scripts/sync-brand.mjs). Luôn là ảnh trang trí (alt="").
import kienChao from '../assets/brand/kien-chao.png?w=69;138&responsive'
import kienChiTay from '../assets/brand/kien-chi-tay.webp?w=150;300&responsive'
import kienReo from '../assets/brand/kien-reo.webp?w=110;212&responsive'
import kienLaptop from '../assets/brand/kien-laptop.webp?w=120;228&responsive'
import kienTenLua from '../assets/brand/kien-ten-lua.webp?w=128;254&responsive'
import kienYTuong from '../assets/brand/kien-y-tuong.webp?w=90;180&responsive'
import kienCup from '../assets/brand/kien-cup.webp?w=110;214&responsive'
import kienBanDo from '../assets/brand/kien-ban-do.webp?w=100;202&responsive'
import kienDoc from '../assets/brand/kien-doc.webp?w=100;202&responsive'
import kienKinhLup from '../assets/brand/kien-kinh-lup.webp?w=96;192&responsive'
import kienSao from '../assets/brand/kien-sao.webp?w=110;217&responsive'
import kienSuyNghi from '../assets/brand/kien-suy-nghi.webp?w=92;182&responsive'
import kienTim from '../assets/brand/kien-tim.webp?w=96;190&responsive'
import kienTotNghiep from '../assets/brand/kien-tot-nghiep.webp?w=98;194&responsive'
import kienNgonCai from '../assets/brand/kien-ngon-cai.webp?w=158;314&responsive'
import monTiengAnh from '../assets/brand/mon-tieng-anh.png?w=93;186&responsive'
import monKhtn from '../assets/brand/mon-khtn.png?w=93;186&responsive'
import monToan from '../assets/brand/mon-toan.png?w=93;186&responsive'
import monVan from '../assets/brand/mon-van.png?w=93;186&responsive'
import hanhTrinh from '../assets/brand/kham-pha-hanh-trinh.png?w=116;232&responsive'
import nongTrai from '../assets/brand/kham-pha-nong-trai.png?w=116;232&responsive'
import lopHocThem from '../assets/brand/lop-hoc-them.png?w=161;322&responsive'
import lopOTruong from '../assets/brand/lop-o-truong.png?w=64;124&responsive'
import canhThamHiem from '../assets/brand/canh-tham-hiem.webp?w=320;484&responsive'
import vatSao from '../assets/brand/vat-sao.webp?w=56;112&responsive'
import vatCup from '../assets/brand/vat-cup.webp?w=56;112&responsive'
import vatRuongVang from '../assets/brand/vat-ruong-vang.webp?w=72;144&responsive'

export const art = {
  'kien-chao': kienChao,
  'kien-chi-tay': kienChiTay,
  'kien-reo': kienReo,
  'kien-laptop': kienLaptop,
  'kien-ten-lua': kienTenLua,
  'kien-y-tuong': kienYTuong,
  'kien-cup': kienCup,
  'kien-ban-do': kienBanDo,
  'kien-doc': kienDoc,
  'kien-kinh-lup': kienKinhLup,
  'kien-sao': kienSao,
  'kien-suy-nghi': kienSuyNghi,
  'kien-tim': kienTim,
  'kien-tot-nghiep': kienTotNghiep,
  'kien-ngon-cai': kienNgonCai,
  'mon-tieng-anh': monTiengAnh,
  'mon-khtn': monKhtn,
  'mon-toan': monToan,
  'mon-van': monVan,
  'hanh-trinh': hanhTrinh,
  'nong-trai': nongTrai,
  'lop-hoc-them': lopHocThem,
  'lop-o-truong': lopOTruong,
  'canh-tham-hiem': canhThamHiem,
  'vat-sao': vatSao,
  'vat-cup': vatCup,
  'vat-ruong-vang': vatRuongVang,
}
export type ArtName = keyof typeof art
