import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  FormControl,
  FormLabel,
  Input,
  Select,
  Textarea,
  useToast
} from "@chakra-ui/react";
import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export default function BookingModal({ isOpen, onClose, apartments, refreshData }) {
  const [apartmentNumber, setApartmentNumber] = useState("");
  const [facilityType, setFacilityType] = useState("BBQ");
  const [bookingDate, setBookingDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("MORNING");
  const [note, setNote] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSubmit = async () => {
    if (!apartmentNumber || !bookingDate) {
      toast({
        title: "Lỗi",
        description: "Vui lòng chọn Căn hộ và Ngày đặt.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API_BASE_URL}/api/bookings`, {
        apartmentNumber,
        facilityType,
        bookingDate,
        timeSlot,
        note
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast({
        title: "Thành công",
        description: "Yêu cầu đặt chỗ đã được gửi. Chờ Ban quản lý xác nhận.",
        status: "success",
        duration: 4000,
        isClosable: true,
      });
      
      // Reset form
      setBookingDate("");
      setNote("");
      if (apartments.length === 1) setApartmentNumber(apartments[0]);
      
      refreshData();
      onClose();
    } catch (error) {
      toast({
        title: "Lỗi đặt chỗ",
        description: error.response?.data?.message || "Khung giờ này đã có người đặt, vui lòng chọn giờ khác.",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  React.useEffect(() => {
    if (apartments && apartments.length === 1 && !apartmentNumber) {
      setApartmentNumber(apartments[0]);
    }
  }, [apartments, apartmentNumber]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Đăng ký sử dụng Tiện ích</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <FormControl mb={4}>
            <FormLabel>Căn hộ</FormLabel>
            <Select 
              placeholder="Chọn căn hộ" 
              value={apartmentNumber}
              onChange={(e) => setApartmentNumber(e.target.value)}
            >
              {apartments.map((apt) => (
                <option key={apt} value={apt}>{apt}</option>
              ))}
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Tiện ích muốn đặt</FormLabel>
            <Select 
              value={facilityType}
              onChange={(e) => setFacilityType(e.target.value)}
            >
              <option value="BBQ">Khu vực nướng BBQ</option>
              <option value="TENNIS_COURT">Sân Tennis</option>
              <option value="SWIMMING_POOL">Hồ bơi</option>
              <option value="GYM">Phòng Gym</option>
              <option value="COMMUNITY_ROOM">Phòng sinh hoạt chung</option>
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Ngày sử dụng</FormLabel>
            <Input 
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
            />
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Khung giờ</FormLabel>
            <Select 
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
            >
              <option value="MORNING">Buổi sáng (08:00 - 12:00)</option>
              <option value="AFTERNOON">Buổi chiều (13:00 - 17:00)</option>
              <option value="EVENING">Buổi tối (18:00 - 22:00)</option>
            </Select>
          </FormControl>

          <FormControl>
            <FormLabel>Ghi chú (Số lượng người dự kiến)</FormLabel>
            <Textarea 
              placeholder="VD: Gia đình 5 người..." 
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button colorScheme="gray" mr={3} onClick={onClose} isDisabled={isLoading}>
            Hủy
          </Button>
          <Button colorScheme="blue" onClick={handleSubmit} isLoading={isLoading}>
            Xác nhận đặt
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
