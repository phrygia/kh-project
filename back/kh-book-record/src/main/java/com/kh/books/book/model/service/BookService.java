package com.kh.books.book.model.service;

import java.net.URI;
import java.net.URISyntaxException;
import java.nio.charset.StandardCharsets;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

import com.kh.books.book.model.dto.BookResponseDto;
import com.kh.books.exception.KakaoApiException;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class BookService {
	private static final String BASE_URL = "https://apis.yes24.com";
	
//	private final BookMapper bookMapper;
	
	// @Value("${kakao.rest-api-key}")
	// private String kakaoApiKey;

	@Value("${yes24.api}")
	private String yse24ApiKey;
	
	// https://developers.yes24.com/api-doc/goods-item-list
	public BookResponseDto searchBooks(String bookTitle, int page) {
		String url = UriComponentsBuilder.fromUriString(BASE_URL)
				 .path("/v1/goods/itemLis")
				 .queryParam("query", bookTitle)
				 .queryParam("page", page)
				 .queryParam("pageSize", 12)
			 	 .encode(StandardCharsets.UTF_8)
				 .toUriString();
		
		try {
		    URI uri = new URI(url);
		    return request(uri);
		} catch(URISyntaxException e) {
		  throw new KakaoApiException("검색어를 다시 확인해 주세요.");
		} catch (RestClientException e) {
	        throw new KakaoApiException("책 검색에 실패했어요. 잠시 후 다시 시도해 주세요.");
	    }
	}
	
	public BookResponseDto searchBook(String isbn) {
		String url = UriComponentsBuilder.fromUriString(BASE_URL)
				 .path("/v1/goods/itemDetail")
				//  .queryParam("detail", "Y")
				 .queryParam("query", isbn)
			 	 .encode(StandardCharsets.UTF_8)
				 .toUriString();
		
		
		try {
		    URI uri = new URI(url);
		    return request(uri);
		} catch(URISyntaxException e) {
		  throw new KakaoApiException("검색어를 다시 확인해 주세요.");
		} catch (RestClientException e) {
	        throw new KakaoApiException("책 검색에 실패했어요. 잠시 후 다시 시도해 주세요.");
	    }
	}
	
	private BookResponseDto request(URI uri) {

		HttpHeaders headers = new HttpHeaders();
		headers.set("X-Api-Key", yse24ApiKey);
		
		return new RestTemplate().exchange(uri,HttpMethod.GET,
				new HttpEntity<>(headers), BookResponseDto.class).getBody();
	}

}
 