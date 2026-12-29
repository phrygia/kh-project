package com.kh.books.book.model.service;

import java.net.URI;
import java.net.URISyntaxException;
import java.nio.charset.StandardCharsets;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.kh.books.book.model.dto.BookDetailDto;
import com.kh.books.book.model.dto.BookListDto;
import com.kh.books.book.model.dto.BookResponseDto;
import com.kh.books.book.model.dto.Yes24DetailResponseDto;
import com.kh.books.book.model.dto.Yes24ResponseDto;
import com.kh.books.exception.KakaoApiException;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class BookService {
	private static final String BASE_URL = "https://apis.yes24.com";
	
//	private final BookMapper bookMapper;

	@Value("${yes24.api}")
	private String yse24ApiKey;
	
	public BookResponseDto<BookListDto> searchBooks(String bookTitle, int page) {
		String url = UriComponentsBuilder.fromUriString(BASE_URL)
				 .path("/v1/goods/itemList")
				 .queryParam("query", bookTitle)
				 .queryParam("category", "BOOK")
				 .queryParam("page", page)
				 .queryParam("pageSize", 24)
			 	 .encode(StandardCharsets.UTF_8)
				 .toUriString();
		
		try {
		    URI uri = new URI(url);
		    return request(uri, Yes24ResponseDto.class).getData();
		} catch(URISyntaxException e) {
		  throw new KakaoApiException("검색어를 다시 확인해 주세요.");
		} catch (HttpClientErrorException.NotFound e) {
		    // YES24는 검색 결과가 없으면 404를 보냄 -> 빈 결과로 응답
		    return new BookResponseDto<>();
		} catch (RestClientException e) {
	        throw new KakaoApiException("책 검색에 실패했어요. 잠시 후 다시 시도해 주세요.");
	    }
	}
	
	public BookResponseDto<BookDetailDto> searchBook(String isbn) {
		String url = UriComponentsBuilder.fromUriString(BASE_URL)
				 .path("/v1/goods/itemDetail")
				 .queryParam("searchType", "ISBN13")
				 .queryParam("query", isbn)
			 	 .encode(StandardCharsets.UTF_8)
				 .toUriString();
		
		try {
		    URI uri = new URI(url);
		    return request(uri, Yes24DetailResponseDto.class).getData();
		} catch(URISyntaxException e) {
		  throw new KakaoApiException("검색어를 다시 확인해 주세요.");
		} catch (RestClientException e) {
	        throw new KakaoApiException("책 검색에 실패했어요. 잠시 후 다시 시도해 주세요.");
	    }
	}
	
	private <T> T request(URI uri, Class<T> type) {
		HttpHeaders headers = new HttpHeaders();
		headers.set("X-Api-Key", yse24ApiKey);
		
		return new RestTemplate().exchange(uri,HttpMethod.GET,
				new HttpEntity<>(headers), type).getBody();
	}

}
 