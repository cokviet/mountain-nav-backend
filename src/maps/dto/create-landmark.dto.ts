export class CreateLandmarkDto {
  name: string;           // Tên dân gian (Ví dụ: Suối Nước Trong)
  lat: number;            // Vĩ độ
  lng: number;            // Kinh độ
  altitude?: number;      // Độ cao (không bắt buộc)
  tags?: string[];        // Các thẻ gắn kèm (ví dụ: 'điểm có sóng')
}