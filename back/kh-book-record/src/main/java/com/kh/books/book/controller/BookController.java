package com.kh.books.book.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.kh.books.book.model.dto.KakaoBookResponse;
import com.kh.books.book.model.service.BookService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@CrossOrigin("*")
@RequestMapping("/api/books")
@RequiredArgsConstructor
public class BookController {
	
	private final BookService bookService;
	
	@GetMapping
	public ResponseEntity<KakaoBookResponse> searchBooks(@RequestParam(name="query") String bookTitle,
										 @RequestParam("page") int page) {
		KakaoBookResponse response = bookService.searchBooks(bookTitle, page);
		return ResponseEntity.status(HttpStatus.OK).body(response);
	}
}
