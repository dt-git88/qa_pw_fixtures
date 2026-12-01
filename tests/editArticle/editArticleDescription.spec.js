import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';

test.beforeEach(
  async ({
    page,
    user,
    articleWithoutTags,
    homePage,
    createArticlePage,
    viewArticlePage,
  }) => {
    await signUpUser(page, user);
    await homePage.clickNewArticleLink();
    await createArticlePage.submitCreateArticleForm(articleWithoutTags);
    await viewArticlePage.assertArticleTitleIsVisible(articleWithoutTags.title);
  },
);

test('Edit the article description for the existing article', async ({
  logger,
  articleWithoutTags,
  viewArticlePage,
  editArticlePage,
}) => {
  const newDescription = generateNewArticleData(logger).description;

  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the current description', async () => {
    await editArticlePage.assertDescriptionFieldHasValue(
      articleWithoutTags.description,
    );
  });

  await test.step('Enter the new description', async () => {
    await editArticlePage.fillDescriptionField(newDescription);
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Reload the article page', async () => {
    await viewArticlePage.reloadArticlePage();
  });

  await test.step('Open the edit article form again', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the new description', async () => {
    await editArticlePage.assertDescriptionFieldHasValue(newDescription);
  });
});
