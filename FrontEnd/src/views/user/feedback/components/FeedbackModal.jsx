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
  Textarea,
  Select,
  useToast
} from "@chakra-ui/react";
import React, { useState } from "react";
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

export default function FeedbackModal({ isOpen, onClose, apartments, refreshData }) {
  const [apartmentNumber, setApartmentNumber] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSubmit = async () => {
    if (!apartmentNumber || !title || !content) {
      toast({
        title: "Lỗi",
        description: "Vui lòng điền đầy đủ thông tin",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API_BASE_URL}/api/feedbacks`, {
        apartmentNumber,
        title,
        content
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      toast({
        title: "Thành công",
        description: "Yêu cầu của bạn đã được gửi đến Ban quản lý",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      
      // Reset form
      setTitle("");
      setContent("");
      if (apartments.length === 1) setApartmentNumber(apartments[0]);
      
      refreshData();
      onClose();
    } catch (error) {
      toast({
        title: "Lỗi",
        description: error.response?.data?.message || "Không thể gửi yêu cầu",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Set default apartment if only one
  React.useEffect(() => {
    if (apartments && apartments.length === 1 && !apartmentNumber) {
      setApartmentNumber(apartments[0]);
    }
  }, [apartments, apartmentNumber]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Gửi Phản ánh / Yêu cầu mới</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <FormControl mb={4}>
            <FormLabel>Căn hộ</FormLabel>
            <Select 
              placeholder="Chọn căn hộ của bạn" 
              value={apartmentNumber}
              onChange={(e) => setApartmentNumber(e.target.value)}
            >
              {apartments.map((apt) => (
                <option key={apt} value={apt}>{apt}</option>
              ))}
            </Select>
          </FormControl>

          <FormControl mb={4}>
            <FormLabel>Tiêu đề</FormLabel>
            <Input 
              placeholder="VD: Hỏng đèn hành lang tầng 5" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </FormControl>

          <FormControl>
            <FormLabel>Nội dung chi tiết</FormLabel>
            <Textarea 
              placeholder="Mô tả chi tiết vấn đề..." 
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button colorScheme="gray" mr={3} onClick={onClose} isDisabled={isLoading}>
            Hủy
          </Button>
          <Button colorScheme="blue" onClick={handleSubmit} isLoading={isLoading}>
            Gửi yêu cầu
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
