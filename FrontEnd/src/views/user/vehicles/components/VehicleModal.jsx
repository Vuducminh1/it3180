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
  useToast
} from "@chakra-ui/react";
import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export default function VehicleModal({ isOpen, onClose, apartments, refreshData }) {
  const [apartmentNumber, setApartmentNumber] = useState("");
  const [licensePlate, setLicensePlate] = useState("");
  const [vehicleName, setVehicleName] = useState("");
  const [color, setColor] = useState("");
  const [vehicleType, setVehicleType] = useState("MOTORBIKE");
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSubmit = async () => {
    if (!apartmentNumber || !licensePlate || !vehicleName) {
      toast({
        title: "Lỗi",
        description: "Vui lòng điền đầy đủ Biển số xe, Tên xe và Căn hộ.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API_BASE_URL}/api/vehicles`, {
        apartmentNumber,
        licensePlate,
        vehicleName,
        color,
        vehicleType
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast({
        title: "Đăng ký thành công",
        description: "Yêu cầu cấp thẻ xe đã được gửi đến Ban quản lý",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      
      // Reset form
      setLicensePlate("");
      setVehicleName("");
      setColor("");
      setVehicleType("MOTORBIKE");
      if (apartments.length === 1) setApartmentNumber(apartments[0]);
      
      refreshData();
      onClose();
    } catch (error) {
      toast({
        title: "Lỗi đăng ký",
        description: error.response?.data?.message || "Không thể gửi yêu cầu",
        status: "error",
        duration: 3000,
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
        <ModalHeader>Đăng ký cấp thẻ xe mới</ModalHeader>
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
            <FormLabel>Biển số xe</FormLabel>
            <Input 
              placeholder="VD: 29A-12345" 
              value={licensePlate}
              onChange={(e) => setLicensePlate(e.target.value.toUpperCase())}
            />
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Tên xe / Hãng xe</FormLabel>
            <Input 
              placeholder="VD: Honda Vision, Vinfast VF8" 
              value={vehicleName}
              onChange={(e) => setVehicleName(e.target.value)}
            />
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Màu xe</FormLabel>
            <Input 
              placeholder="VD: Đỏ đen" 
              value={color}
              onChange={(e) => setColor(e.target.value)}
            />
          </FormControl>

          <FormControl>
            <FormLabel>Loại phương tiện</FormLabel>
            <Select 
              value={vehicleType}
              onChange={(e) => setVehicleType(e.target.value)}
            >
              <option value="MOTORBIKE">Xe máy</option>
              <option value="CAR">Ô tô</option>
              <option value="BICYCLE">Xe đạp</option>
            </Select>
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button colorScheme="gray" mr={3} onClick={onClose} isDisabled={isLoading}>
            Hủy
          </Button>
          <Button colorScheme="blue" onClick={handleSubmit} isLoading={isLoading}>
            Đăng ký
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
