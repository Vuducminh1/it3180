import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Button,
  Flex,
  Text,
  useColorModeValue,
  useToast,
  Image,
} from '@chakra-ui/react';
import React, { useState } from 'react';
import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080';

const PaymentModal = ({ isOpen, onClose, id }) => {
  const textColor = useColorModeValue('secondaryGray.900', 'white');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleVNPayPayment = async () => {
    if (!id) return;
    setIsLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(
        `${API_BASE_URL}/api/vnpay/create-payment?billId=${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data && response.data.url) {
        // Chuyển hướng trình duyệt sang cổng thanh toán VNPay
        window.location.href = response.data.url;
      } else {
        throw new Error('Không nhận được URL thanh toán từ server');
      }
    } catch (err) {
      console.error('VNPay Error:', err);
      toast({
        title: 'Lỗi khởi tạo thanh toán',
        description: err.response?.data?.message || err.message,
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>
          <Text fontSize="lg" fontWeight="700" color={textColor}>
            Thanh toán hóa đơn
          </Text>
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Flex direction="column" justify="center" align="center" py={4}>
            <Text fontSize="md" fontWeight="500" color={textColor} mb={6} textAlign="center">
              Vui lòng chọn phương thức thanh toán cho hóa đơn của bạn.
            </Text>
            
            <Button
              w="100%"
              h="60px"
              colorScheme="blue"
              onClick={handleVNPayPayment}
              isLoading={isLoading}
              loadingText="Đang kết nối..."
              leftIcon={
                <Image 
                  src="https://vnpay.vn/s1/vnpay/logo.svg" 
                  alt="VNPay" 
                  height="30px" 
                  bg="white" 
                  p={1} 
                  borderRadius="md" 
                />
              }
            >
              Thanh toán qua VNPay
            </Button>
          </Flex>
        </ModalBody>
        <ModalFooter>
          <Button
            variant="ghost"
            colorScheme="gray"
            onClick={onClose}
            isDisabled={isLoading}
          >
            Hủy
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default PaymentModal;
